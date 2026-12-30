import { database, store } from "./database.js";
import { validAccountData } from "./store.js";
import { revisionFor } from "./account.js";

export function downloadArchive(req, res) {
  const archive = database.prepare("SELECT original_json FROM sample_archives WHERE user_id = ?")
    .get(req.user.id)?.original_json;
  if (!archive) return res.status(404).json({ error: "No previous inventory." });
  res.set("Cache-Control", "no-store").attachment("medistock-previous-inventory.json").send(archive);
}

export function saveInventory(req, res) {
  if (!validAccountData(req.body))
    return res.status(400).json({ error: "The inventory data has an invalid format." });
  const id = req.user.id;
  const { shop, location, owner, medicines, suppliers, history } = req.body;
  const next = { shop, location, owner, medicines, suppliers, history };
  database.exec("BEGIN IMMEDIATE");
  try {
    const { document, key, data } = store.get(id);
    const revision = revisionFor(id, data);
    if (req.get("If-Match") !== '"' + revision + '"') {
      database.exec("ROLLBACK");
      return res.status(409).json({ error: "Inventory changed. Refresh before saving again." });
    }
    document.accounts[key] = next;
    store.write(document);
    database.exec("COMMIT");
  } catch (error) {
    database.exec("ROLLBACK");
    throw error;
  }
  res.json({ saved: true, revision: revisionFor(id, next) });
}
