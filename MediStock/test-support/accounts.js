import assert from "node:assert/strict";

export async function register(server, email) {
  const result = await server.request("auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password: "test-passphrase" }),
  });
  assert.equal(result.status, 201);
  return { cookie: result.headers.get("set-cookie").split(";")[0], ...await result.json() };
}

export const inventory = {
  shop: "Test pharmacy", owner: "Owner", location: "Karur",
  medicines: [{ id: 101, name: "Item", category: "Others", batch: "ABC", stock: 3,
    supplier: 1, price: 12, limit: 2, expiry: "2030-12-01" }],
  suppliers: [{ id: 1, name: "Wholesale", city: "", email: "" }],
  history: [{ date: "2026-08-10", type: "Sale", name: "Item", batch: "ABC",
    qty: 1, price: 12, supplier: "Wholesale" }],
};
