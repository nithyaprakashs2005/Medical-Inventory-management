import { test } from "node:test";
import assert from "node:assert/strict";
import { catalog, demoData, emptyData } from "../src/data.js";
import { separateSamples } from "../server/inventory.js";

test("suggestions do not populate a new account", () => {
  assert.ok(catalog.length);
  assert.ok(catalog.every(m => !("price" in m) && !("stock" in m)));
  assert.deepEqual(emptyData(), {
    shop: "", location: "", owner: "", medicines: [], suppliers: [], history: [],
  });
});

test("older sample batches stay separate after a deletion, sale and purchase", () => {
  const data = demoData("2024-03-01");
  data.medicines.pop();
  for (const [i, type] of ["Sale", "Purchase"].entries()) {
    const m = data.medicines[i];
    m.stock += type === "Sale" ? -2 : 2;
    data.history.unshift({ type, name: m.name, batch: m.batch, qty: 2 });
  }
  const original = structuredClone(data);
  assert.deepEqual(separateSamples(data), emptyData());
  assert.deepEqual(data, original);
});
