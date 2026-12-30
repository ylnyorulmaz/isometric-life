import { log, isFailure } from "./log.ts";
// Kalıcı kayıt: IndexedDB (Dexie). Açılamazsa oyun bellek içi kayıtla sürer.
import Dexie from "dexie";
import type { CharacterRecord, WorldRecord } from "./state.ts";
import type { NeighborhoodRecord } from "./neighborhoodState.ts";

export type Save = { world?: WorldRecord; characters: CharacterRecord[] };

export type Store = {
  persistent: boolean;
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

class DexieStore implements Store {
  persistent = true;
  private db: Dexie;

  constructor() {
    this.db = new Dexie("avlu");
    this.db.version(1).stores({ characters: "++id, createdAt", world: "key" });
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

  async load(): Promise<Save> {
    const [world, characters] = await Promise.all([
      this.world.get("world"),
      this.people.orderBy("createdAt").toArray(),
    ]);
    return { world, characters };
  }

  async save(world: WorldRecord, characters: CharacterRecord[]) {
    // Freeze both tables before the first await. A frame can advance during I/O.
    const copy = structuredClone({ world, characters });
    const ids = await this.db.transaction(
      "rw",
      this.people,
      this.world,
      async () => {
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
      },
    );
    // Aborted transactions must not publish keys that were never committed.
    ids.forEach((id, i) => (characters[i].id = id));
  }

  async clear() {
    await this.db.transaction("rw", this.people, this.world, async () => {
      await this.people.clear();
      await this.world.clear();
    });
  }

  // The neighborhood shares the world table under its own key.
  private get records() {
    return this.db.table<{ key: string }, string>("world");
  }
  async neighborhood() {
    return this.records.get("neighborhood");
  }
  async saveNeighborhood(n: NeighborhoodRecord) {
    await this.records.put(n);
  }
  async travel(n: NeighborhoodRecord, next: Save) {
    const copy = structuredClone({ n, next });
    const ids = await this.db.transaction(
      "rw",
      this.people,
      this.world,
      async () => {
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
      },
    );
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
