import { test } from "node:test";
import assert from "node:assert/strict";
import { demoData, emptyData } from "../src/data.js";
import { separateSamples } from "../server/inventory.js";

test("keep new batches, manual corrections, entered activity and profile changes", () => {
  const data = demoData("2025-10-09");
  data.shop = "Custom pharmacy";
  data.medicines[0].stock = 13;
  const supplier = { id: 150, name: "New supplier", city: "", email: "" };
  const batch = { ...data.medicines[1], id: 200, batch: "MYBATCH", supplier: 150 };
  const sale = { name: batch.name, batch: batch.batch, type: "Sale", qty: 4 };
  data.suppliers.unshift(supplier);
  data.medicines.unshift(batch);
  data.history.unshift(sale);
  const live = separateSamples(data);
  assert.equal(live.shop, data.shop);
  assert.deepEqual(live.suppliers, [supplier]);
  assert.deepEqual(live.medicines, [batch, { ...data.medicines[1], supplier: 0 }]);
  assert.deepEqual(live.history, [sale]);
});

test("leave accounts alone without a full exact match to the demo history", () => {
  const data = demoData();
  data.history[101].price += 1;
  assert.equal(separateSamples(data), null);
  assert.equal(separateSamples(emptyData()), null);
});
