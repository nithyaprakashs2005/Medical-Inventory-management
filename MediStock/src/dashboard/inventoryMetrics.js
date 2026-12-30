import { alertFor, rupees } from "../data.js";

export default function inventoryMetrics(medicines) {
  const units = medicines.reduce((sum, m) => sum + m.stock, 0);
  const value = medicines.reduce((sum, m) => sum + m.price * m.stock, 0);
  return [
    ["Medicine batches", medicines.length, "Inventory", "Inventory"],
    ["Units on hand", units.toLocaleString("en-IN"), "Inventory", "units"],
    ["Inventory value", rupees(value), "Reports", "rupee"],
    [
      "Low stock",
      medicines.filter((m) => alertFor(m, "Low stock")).length,
      "Stock Alerts",
      "Stock Alerts",
      "Low stock",
    ],
    [
      "Expiring soon",
      medicines.filter((m) => alertFor(m, "Expiring soon")).length,
      "Stock Alerts",
      "calendar",
      "Expiring soon",
    ],
  ];
}
