import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { demoData, emptyData } from "../src/data.js";
import { InventoryStore } from "../server/store.js";
import { temporaryFiles } from "../test-support/server.js";

test("import live inventory once and keep the original archive out of db.json", t => {
  const { json } = temporaryFiles(t);
  const db = new DatabaseSync(":memory:");
  t.after(() => db.close());
  db.exec(`
    CREATE TABLE users (id INTEGER PRIMARY KEY);
    CREATE TABLE account_data (user_id INTEGER PRIMARY KEY, data_json TEXT);
    CREATE TABLE sample_archives (user_id INTEGER PRIMARY KEY, original_json TEXT);
    INSERT INTO users VALUES (1);
  `);
  const old = demoData("2025-03-10");
  old.shop = "My pharmacy";
  db.prepare("INSERT INTO account_data VALUES (1, ?)").run(JSON.stringify(old));
  const store = new InventoryStore(db, json);
  const { document, data } = store.get(1);
  assert.deepEqual(data, { ...emptyData(), shop: old.shop });
  const archive = db.prepare("SELECT original_json FROM sample_archives").get();
  assert.deepEqual(JSON.parse(archive.original_json), old);
  data.shop = "Updated pharmacy";
  store.write(document);
  assert.deepEqual(new InventoryStore(db, json).get(1).data, data);
  writeFileSync(json, "invalid JSON");
  assert.throws(() => new InventoryStore(db, json), SyntaxError);
  assert.equal(readFileSync(json, "utf8"), "invalid JSON");
  rmSync(json);
  assert.throws(() => new InventoryStore(db, json), /Missing inventory/);
});
