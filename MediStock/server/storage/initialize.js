import { existsSync } from "node:fs";
import { migrateAccounts } from "./migrate.js";

export function initializeStore(store) {
  const { database, path } = store;
  database.exec(`
    CREATE TABLE IF NOT EXISTS inventory_keys (
      user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
      inventory_key TEXT NOT NULL UNIQUE
    );
    BEGIN IMMEDIATE;
  `);
  try {
    const create = path && !existsSync(path);
    const document = create ? { accounts: {} } : store.read();
    const changed = migrateAccounts(store, document);
    if (changed || create) store.write(document);
    database.exec("COMMIT");
  } catch (error) {
    database.exec("ROLLBACK");
    throw error;
  }
}
