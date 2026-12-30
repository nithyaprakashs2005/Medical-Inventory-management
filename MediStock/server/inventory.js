import { isDeepStrictEqual } from "node:util";
import { demoData, emptyData } from "../src/data.js";

// Older registrations received a complete 30-day demonstration ledger.
// Require an exact match before separating anything from a saved account.
export function separateSamples(data) {
  const count = 30 * 2 * 4;
  if (data.history.length < count) return null;
  const tail = data.history.slice(-count);
  const seed = demoData(tail[0].date);
  if (!isDeepStrictEqual(tail, seed.history)) return null;

  const live = emptyData();
  for (const key of ["shop", "location", "owner"]) {
    if (data[key] !== seed[key]) live[key] = data[key];
  }
  live.suppliers = data.suppliers.filter(s => !seed.suppliers.some(old => isDeepStrictEqual(s, old)));
  const supplierIds = new Set(live.suppliers.map(s => s.id));
  const extra = data.history.slice(0, -count);
  const examples = new Map(seed.medicines.map(m => [m.id, m]));
  const archived = new Set(seed.medicines.map(m => JSON.stringify([m.name, m.batch])));
  for (const m of data.medicines) {
    const old = examples.get(m.id);
    if (old) {
      // Sales and restocks on the original example batches are sample activity.
      // Keep explicitly edited records, including manual stock corrections.
      const stock = extra.reduce((qty, h) => h.name === old.name && h.batch === old.batch
        ? qty + (h.type === "Purchase" ? h.qty : -h.qty) : qty, old.stock);
      if (isDeepStrictEqual(m, { ...old, stock })) continue;
    }
    archived.delete(JSON.stringify([m.name, m.batch]));
    live.medicines.push({ ...m, supplier: supplierIds.has(m.supplier) ? m.supplier : 0 });
  }
  live.history = extra.filter(h => !archived.has(JSON.stringify([h.name, h.batch])));
  return live;
}
