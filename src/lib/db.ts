import { MongoClient, type Collection } from "mongodb";

/*
 * Server-only data access. Content lives in MongoDB (database "dr_aymen", collection "content"):
 * one document per item, { collection, id, position, data, created_at }, where `data` keeps the
 * shape from src/lib/content.ts. Files stay in Supabase Storage (uploadLink below).
 * Never import this from a client component: it holds the database credentials.
 */
export type Item = { id: string } & Record<string, unknown>;
type Doc = { collection: string; id: string; position: number; data: Item; created_at: Date };

let ready: Promise<Collection<Doc>> | undefined;
function content() {
  // One client per server instance, reused across requests (the driver pools connections).
  ready ??= (async () => {
    const uri = process.env.MONGODB_URI ?? process.env.monogo_db;
    if (!uri) throw new Error("MongoDB is not configured (set MONGODB_URI)");
    const col = (await new MongoClient(uri).connect()).db("dr_aymen").collection<Doc>("content");
    await col.createIndex({ collection: 1, id: 1 }, { unique: true });
    await col.createIndex({ collection: 1, position: 1, created_at: -1 });
    return col;
  })().catch((e) => { ready = undefined; throw e; }); // retry on the next call
  return ready;
}

/** Items in display order (newest first when no order was set). `since` filters by creation time. */
export async function list(collection: string, since?: Date): Promise<Item[]> {
  const docs = await (await content())
    .find({ collection, ...(since && { created_at: { $gte: since } }) }, { projection: { data: 1 } })
    .sort({ position: 1, created_at: -1 })
    .toArray();
  return docs.map((d) => d.data);
}

export async function get(collection: string, id: string): Promise<Item | undefined> {
  return (await (await content()).findOne({ collection, id }, { projection: { data: 1 } }))?.data;
}

/** Insert or overwrite items; `start` is the display position of the first one. */
export async function save(collection: string, items: Item[], start = 0) {
  if (!items.length) return;
  await (await content()).bulkWrite(items.map((data, i) => ({
    updateOne: {
      filter: { collection, id: data.id },
      update: { $set: { position: start + i, data }, $setOnInsert: { created_at: new Date() } },
      upsert: true,
    },
  })));
}

/** Make the collection exactly `items`, in that order (what the admin's list editors send). */
export async function replace(collection: string, items: Item[]) {
  await save(collection, items);
  // Upsert first, then drop the rest: a failed write never leaves the collection empty.
  await (await content()).deleteMany({ collection, id: { $nin: items.map((x) => x.id) } });
}

export async function remove(collection: string, id: string) {
  return (await (await content()).deleteOne({ collection, id })).deletedCount > 0;
}

export const count = async (collection: string) => (await content()).countDocuments({ collection });

/**
 * A one-time link the browser PUTs a file to, straight into Storage (skips the 4.5 MB function body limit).
 * Images go to the public bucket; videos to the private one, served through /api/media.
 */
export async function uploadLink(bucket: string, path: string) {
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.supabase_key;
  if (!base || !key) throw new Error("Supabase Storage is not configured");
  const res = await fetch(`${base}/storage/v1/object/upload/sign/${bucket}/${path}`, { method: "POST", headers: { apikey: key, Authorization: `Bearer ${key}` }, cache: "no-store" });
  if (!res.ok) throw new Error(`Supabase Storage ${res.status}: ${await res.text()}`);
  return `${base}/storage/v1${((await res.json()) as { url: string }).url}`;
}
