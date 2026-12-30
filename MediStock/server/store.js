import { randomUUID } from "node:crypto";
import { emptyData } from "../src/data.js";
import { initializeStore } from "./storage/initialize.js";
import { readDocument, validAccountData, writeDocument } from "./storage/document.js";
export { validAccountData };

// SQLite maps accounts to anonymous JSON keys and locks writes with BEGIN IMMEDIATE.
export class InventoryStore {
  constructor(database, path) {
    this.database = database;
    this.path = path;
    this.memory = { accounts: {} };
    initializeStore(this);
  }

  read() {
    return this.path ? readDocument(this.path) : structuredClone(this.memory);
  }

  write(document) {
    if (this.path) writeDocument(this.path, document);
    else this.memory = structuredClone(document);
  }

  add(document, id, data = emptyData()) {
    if (!validAccountData(data)) throw new Error("Invalid inventory data.");
    const key = randomUUID();
    this.database.prepare("INSERT INTO inventory_keys VALUES (?, ?)").run(id, key);
    document.accounts[key] = data;
  }

  get(id) {
    const { inventory_key: key } = this.database
      .prepare("SELECT inventory_key FROM inventory_keys WHERE user_id = ?").get(id);
    const document = this.read();
    const data = document.accounts[key];
    if (!data) throw new Error("Missing inventory in db.json.");
    return { document, key, data };
  }
}
