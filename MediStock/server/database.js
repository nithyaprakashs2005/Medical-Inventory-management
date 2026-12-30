import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { InventoryStore } from "./store.js";
import { schema } from "./schema.js";

const databasePath =
  process.env.MEDISTOCK_DB_PATH || fileURLToPath(new URL("../data/medistock.sqlite", import.meta.url));
if (databasePath !== ":memory:") mkdirSync(dirname(resolve(databasePath)), { recursive: true });

export const database = new DatabaseSync(databasePath);
database.exec(schema);

export const store = new InventoryStore(
  database,
  databasePath === ":memory:" ? null : resolve(dirname(databasePath), "db.json"),
);
