import { separateSamples } from "../inventory.js";

function readLegacyAccount(database, id) {
  const old = database.prepare(`
    SELECT data_json, original_json FROM account_data
    LEFT JOIN sample_archives USING (user_id) WHERE user_id = ?
  `).get(id);
  if (!old) throw new Error("Missing legacy account data.");
  const saved = JSON.parse(old.data_json);
  const live = old.original_json ? null : separateSamples(saved);
  if (live) {
    database.prepare("INSERT INTO sample_archives VALUES (?, ?)").run(id, old.data_json);
  }
  return live ?? saved;
}

export function migrateAccounts(store, document) {
  const { database } = store;
  const users = database.prepare(`
    SELECT id, inventory_key FROM users LEFT JOIN inventory_keys ON user_id = id
  `).all();
  let changed = false;
  for (const { id, inventory_key } of users) {
    if (inventory_key) {
      if (!document.accounts[inventory_key]) {
        throw new Error("Missing inventory in db.json. Restore the matching data directory.");
      }
      continue;
    }
    store.add(document, id, readLegacyAccount(database, id));
    changed = true;
  }
  return changed;
}
