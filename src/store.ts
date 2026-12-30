import { log, isFailure } from "./log.ts";
// Kalıcı kayıt: IndexedDB (Dexie). Açılamazsa oyun bellek içi kayıtla sürer.
import { prepareRestore, type Snapshot, type Backup } from "./archive.ts";
import Dexie from "dexie";
import type { CharacterRecord, WorldRecord } from "./state.ts";
import type { NeighborhoodRecord } from "./neighborhoodState.ts";

export type Save = { world?: WorldRecord; characters: CharacterRecord[] };

export type Store = {
  persistent: boolean;
  freeze?(): void;
  onConflict?: () => void;
  backups?(): Promise<Backup[]>;
  restore?(data: Snapshot): Promise<void>;
  load(): Promise<Save>;
  // Kayıtları yazar, silinenleri kaldırır ve yeni kayıtların kimliğini
  // verilen nesnelere geri yazar.
  save(world: WorldRecord, characters: CharacterRecord[]): Promise<void>;
  clear(): Promise<void>;
  /** The saved neighborhood, unchecked. See readNeighborhood. */
  neighborhood(): Promise<unknown>;
  saveNeighborhood(n: NeighborhoodRecord): Promise<void>;
  /** Writes the neighborhood and replaces the current house in one step. */
  travel(n: NeighborhoodRecord, next: Save): Promise<void>;
};

export class MemoryStore implements Store {
  persistent = false;
  private world?: WorldRecord;
  private characters: CharacterRecord[] = [];
  private nextId = 1;

  async load(): Promise<Save> {
    return structuredClone({ world: this.world, characters: this.characters });
  }

  async save(world: WorldRecord, characters: CharacterRecord[]) {
    this.replace(world, characters);
  }

  private replace(
    world: WorldRecord | undefined,
    characters: CharacterRecord[],
  ) {
    // Imported residents may already have keys, in any order.
    for (const { id } of characters)
      if (id !== undefined) this.nextId = Math.max(this.nextId, id + 1);
    for (const record of characters) record.id ??= this.nextId++;
    const copy = structuredClone({ world, characters });
    this.world = copy.world;
    this.characters = copy.characters;
  }

  async clear() {
    this.world = undefined;
    this.characters = [];
    this.map = undefined;
  }

  private map?: NeighborhoodRecord;
  async neighborhood() {
    return this.map && structuredClone(this.map);
  }
  async saveNeighborhood(n: NeighborhoodRecord) {
    this.map = structuredClone(n);
  }
  async travel(n: NeighborhoodRecord, next: Save) {
    this.map = structuredClone(n);
    this.replace(next.world, next.characters);
  }
}

type Meta = { key: "meta"; revision: number; last: number; slot: number };
export class DexieStore implements Store {
  onConflict?: () => void;
  private revision?: number;
  private map?: NeighborhoodRecord;
  private get safety() {
    return this.db.table<Meta | Backup, string>("safety");
  }

  persistent = true;
  private db: Dexie;
  private frozen = false;
  private writing: typeof Dexie.currentTransaction | null = null;
  freeze() {
    this.frozen = true;
    this.writing?.abort();
  }

  constructor() {
    this.db = new Dexie("avlu");
    this.db.version(1).stores({ characters: "++id, createdAt", world: "key" });
    this.db.version(2).stores({ safety: "key" });
  }

  async open() {
    await this.db.open();
  }

  private get people() {
    return this.db.table<CharacterRecord, number>("characters");
  }

  private get world() {
    return this.db.table<WorldRecord, string>("world");
  }

  private async snapshot(): Promise<Snapshot> {
    const [world, characters, neighborhood] = await Promise.all([
      this.world.get("world"),
      this.people.orderBy("createdAt").toArray(),
      this.db.table<NeighborhoodRecord, string>("world").get("neighborhood"),
    ]);
    return { world, characters, neighborhood };
  }

  private async meta(): Promise<Meta> {
    return (
      ((await this.safety.get("meta")) as Meta | undefined) ?? {
        key: "meta",
        revision: 0,
        last: 0,
        slot: 0,
      }
    );
  }
  async load(): Promise<Save> {
    const { meta, data } = await this.db.transaction(
      "r",
      this.people,
      this.world,
      this.safety,
      async () => ({ meta: await this.meta(), data: await this.snapshot() }),
    );
    this.revision = meta.revision;
    this.map = data.neighborhood;
    return { world: data.world, characters: data.characters };
  }
  async backups() {
    const rows = (await this.safety
      .where("key")
      .notEqual("meta")
      .toArray()) as Backup[];
    return rows.sort((a, b) => b.at - a.at);
  }

  // Compare and write in one IndexedDB transaction even without Web Locks.
  // A failed write must leave the revision and the rollback point untouched.
  private async commit<T>(
    kind: "save" | "travel" | "restore" | "clear",
    write: () => Promise<T>,
  ): Promise<T> {
    const expected = this.revision;
    if (expected === undefined) throw new Error("Kayıt henüz okunmadı");
    const result = await this.db.transaction(
      "rw",
      this.people,
      this.world,
      this.safety,
      async () => {
        if (this.frozen) throw new Error("Kayıt durduruldu");
        const tx = Dexie.currentTransaction!;
        this.writing = tx;
        const finish = () => {
          if (this.writing === tx) this.writing = null;
        };
        tx.on("complete", finish);
        tx.on("abort", finish);
        const meta = await this.meta();
        if (meta.revision !== expected) {
          this.onConflict?.();
          throw new Error("Kayıt başka bir sekmede değişti");
        }
        const now = Date.now();
        if (kind === "clear") {
          await this.safety.clear();
          meta.last = meta.slot = 0;
        } else if (
          kind !== "save" ||
          !meta.last ||
          now - meta.last >= 300000 ||
          now < meta.last
        ) {
          const data = await this.snapshot();
          if (data.world && data.characters.length) {
            const rollback = kind === "restore";
            await this.safety.put({
              key: rollback ? "rollback" : "auto" + meta.slot,
              at: now,
              data,
            });
            if (!rollback) {
              meta.slot = (meta.slot + 1) % 3;
              meta.last = now;
            }
          }
        }
        const value = await write();
        await this.safety.put({ ...meta, revision: expected + 1 });
        return value;
      },
    );
    this.revision = expected + 1;
    return result;
  }

  async restore(input: Snapshot) {
    const data = prepareRestore(input);
    await this.commit("restore", async () => {
      await this.people.clear();
      await this.world.clear();
      await this.world.put(data.world!);
      if (data.neighborhood) await this.records.put(data.neighborhood);
      await this.people.bulkAdd(data.characters);
    });
    this.map = data.neighborhood;
  }

  async save(world: WorldRecord, characters: CharacterRecord[]) {
    // Freeze both tables before the first await. A frame can advance during I/O.
    const copy = structuredClone({ world, characters });
    const ids = await this.commit("save", async () => {
      await this.world.put(copy.world);
      const kept: number[] = [];
      for (const { id, ...rest } of copy.characters) {
        const key =
          id === undefined
            ? await this.people.add(rest as CharacterRecord)
            : await this.people.put({ ...rest, id });
        kept.push(key);
      }
      const all = await this.people.toCollection().primaryKeys();
      await this.people.bulkDelete(all.filter((key) => !kept.includes(key)));
      return kept;
    });
    // Aborted transactions must not publish keys that were never committed.
    ids.forEach((id, i) => (characters[i].id = id));
  }

  async clear() {
    await this.commit("clear", async () => {
      await this.people.clear();
      await this.world.clear();
    });
    this.map = undefined;
  }

  // The neighborhood shares the world table under its own key.
  private get records() {
    return this.db.table<{ key: string }, string>("world");
  }
  async neighborhood() {
    return structuredClone(this.map);
  }
  async saveNeighborhood(n: NeighborhoodRecord) {
    const copy = structuredClone(n);
    await this.commit("travel", async () => {
      await this.records.put(copy);
    });
    this.map = copy;
  }
  async travel(n: NeighborhoodRecord, next: Save) {
    const copy = structuredClone({ n, next });
    const ids = await this.commit("travel", async () => {
      const { n, next } = copy;
      await this.records.put(n);
      if (next.world) await this.world.put(next.world);
      else await this.world.delete("world");
      await this.people.clear();
      for (const record of next.characters) {
        const { id, ...rest } = record;
        record.id =
          id === undefined
            ? await this.people.add(rest as CharacterRecord)
            : await this.people.put({ ...rest, id } as CharacterRecord);
      }
      return next.characters.map((record) => record.id);
    });
    this.map = copy.n;
    next.characters.forEach((record, i) => (record.id = ids[i]));
  }
}

export async function openStore(): Promise<Store> {
  try {
    if (typeof indexedDB === "undefined") {
      log("warn", "IndexedDB yok, geçici oturum açıldı");
      return new MemoryStore();
    }
    const store = new DexieStore();
    await store.open();
    return store;
  } catch (error) {
    if (
      !isFailure(
        error,
        "SecurityError",
        "MissingAPIError",
        "NotAllowedError",
        "InvalidStateError",
      )
    )
      throw error;
    log("warn", "IndexedDB kullanılamıyor; kayıt bu oturumla sınırlı", error);
    return new MemoryStore();
  }
}
