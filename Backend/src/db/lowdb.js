import path from 'path';
import { ensureDir } from 'fs-extra';
import { Low } from 'lowdb';
import { JSONFile } from 'lowdb/node';

export async function createLowdb(filePath) {
  const resolved = path.isAbsolute(filePath) ? filePath : path.resolve(process.cwd(), filePath);
  await ensureDir(path.dirname(resolved));
  const adapter = new JSONFile(resolved);
  const db = new Low(adapter, { topics: [], chain: [] });
  await db.read();
  if (!db.data) db.data = { topics: [], chain: [] };
  return db;
}
