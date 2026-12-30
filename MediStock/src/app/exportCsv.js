import { downloadCSV, statusOf } from "../data.js";

export default function exportCsv(screen, rows, transactions, suppliers) {
  if (["Dashboard", "Inventory", "Stock Alerts"].includes(screen)) {
    downloadCSV("inventory", [
      ["Medicine", "Category", "Batch", "Stock", "Unit price INR", "Expiry",
        "Reorder level", "Supplier", "Status"],
      ...rows.map((m) => [
        m.name, m.category, m.batch, m.stock, m.price, m.expiry, m.limit,
        suppliers.find((s) => s.id === m.supplier)?.name || "",
        statusOf(m),
      ]),
    ]);
  } else if (screen === "Suppliers") {
    downloadCSV("suppliers", [
      ["Supplier", "City", "Email"],
      ...suppliers.map((s) => [s.name, s.city, s.email]),
    ]);
  } else {
    downloadCSV(screen, [
      ["Date", "Type", "Medicine", "Batch", "Units", "Price INR", "Total INR", "Supplier"],
      ...transactions.map((t) => [
        t.date,
        t.type,
        t.name,
        t.batch,
        t.qty,
        t.price,
        (t.qty * t.price).toFixed(2),
        t.supplier,
      ]),
    ]);
  }
}
