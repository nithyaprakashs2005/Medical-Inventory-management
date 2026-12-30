import { demoData } from "../data.js";
import saveMedicine from "./saveMedicine.js";
import saveSupplier from "./saveSupplier.js";
import saveTransaction from "./saveTransaction.js";

export default async function submitEditor(e, context) {
  const { title, item, data, demo, saving, setError, persist } = context;
  e.preventDefault();
  if (saving) return;
  const v = Object.fromEntries(new FormData(e.target));
  for (let key in v) {
    v[key] = v[key].trim();
    if (!v[key]) return setError("Fill in all the required fields.");
  }
  if (title === "Add Medicine" || title === "Edit Medicine") {
    await saveMedicine(context, v);
  } else if (title === "Delete Medicine") {
    await persist(
      { ...data, medicines: data.medicines.filter((m) => m.id !== item.id) },
      "Medicine deleted",
    );
  } else if (title === "Add Supplier" || title === "Edit Supplier") {
    await saveSupplier(context, v);
  } else if (title === "Settings") {
    await persist({ ...data, ...v }, "Settings saved");
  } else if (demo && title === "Reset Demo") {
    await persist(demoData(), "Demo data restored");
  } else {
    await saveTransaction(context);
  }
}
