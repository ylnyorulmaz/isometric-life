import { log } from "./log.ts";
// Kalıcı kayıt: IndexedDB (Dexie). Açılamazsa oyun bellek içi kayıtla sürer.
import Dexie from "dexie";
import type { CharacterRecord, WorldRecord } from "./state.ts";

export type Save = { world?: WorldRecord; characters: CharacterRecord[] };

export type Store = {
  persistent: boolean;
  load(): Promise<Save>;
  // Kayıtları yazar, silinenleri kaldırır ve yeni kayıtların kimliğini
  // verilen nesnelere geri yazar.
  save(world: WorldRecord, characters: CharacterRecord[]): Promise<void>;
  clear(): Promise<void>;
};

export class MemoryStore implements Store {
  persistent = false;
  private world?: WorldRecord;
  private characters: CharacterRecord[] = [];
  private nextId = 1;

  async load(): Promise<Save> {
    return {
      world: this.world,
      characters: this.characters.map((record) => ({ ...record })),
    };
  }

  async save(world: WorldRecord, characters: CharacterRecord[]) {
    this.world = { ...world };
    for (const record of characters) record.id ??= this.nextId++;
    const kept = new Set(characters.map((record) => record.id));
    this.characters = characters
      .filter((record) => kept.has(record.id))
      .map((record) => ({ ...record }));
  }

  async clear() {
    this.world = undefined;
    this.characters = [];
  }
}

class DexieStore implements Store {
  persistent = true;
  private db: Dexie;

  constructor() {
    this.db = new Dexie("avlu");
    this.db.version(1).stores({ characters: "++id, createdAt", world: "key" });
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
    await this.db.transaction("rw", this.people, this.world, async () => {
      await this.world.put(world);
      const kept: number[] = [];
      for (const { id, ...rest } of characters) {
        const key =
          id === undefined
            ? await this.people.add(rest as CharacterRecord)
            : await this.people.put({ ...rest, id });
        characters[kept.length].id = key;
        kept.push(key);
      }
      const all = await this.people.toCollection().primaryKeys();
      await this.people.bulkDelete(all.filter((key) => !kept.includes(key)));
    });
  }

  async clear() {
    await this.db.transaction("rw", this.people, this.world, async () => {
      await this.people.clear();
      await this.world.clear();
    });
  }
}

export async function openStore(): Promise<Store> {
  if (typeof indexedDB === "undefined") return new MemoryStore();
  try {
    const store = new DexieStore();
    await store.load();
    return store;
  } catch (error) {
    log("warn", "IndexedDB kullanılamıyor; kayıt bu oturumla sınırlı", error);
    return new MemoryStore();
  }
}