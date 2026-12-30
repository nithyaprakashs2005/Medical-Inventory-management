import { day } from "../data.js";

export default async function saveTransaction({ data, transaction, persist, setError }) {
  const { medicines, history } = data;
  const { chosen, isSale, qty, price, supplierName } = transaction;
  if (!chosen || chosen.expiry < day() || (isSale && chosen.stock < +qty) || +qty < 1)
    return setError("Check the batch and available stock.");
  const entry = {
    date: day(),
    type: isSale ? "Sale" : "Purchase",
    name: chosen.name,
    batch: chosen.batch,
    qty: +qty,
    price: +price,
    supplier: supplierName(chosen.supplier),
  };
  const updated = medicines.map((m) =>
    m.id === chosen.id ? { ...m, stock: m.stock + (isSale ? -qty : +qty) } : m,
  );
  await persist(
    { ...data, medicines: updated, history: [entry, ...history] },
    entry.type + " recorded",
  );
}
