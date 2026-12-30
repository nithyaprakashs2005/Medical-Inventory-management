export { categories, catalog } from "./data/catalog.js";
export { day, dateText, rupees } from "./data/format.js";
export { statusOf, alertFor } from "./data/status.js";
export { demoData } from "./data/demo.js";
export { downloadCSV } from "./data/csv.js";

export function emptyData() {
  return { shop: "", location: "", owner: "", medicines: [], suppliers: [], history: [] };
}
