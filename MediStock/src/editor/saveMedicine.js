export default async function saveMedicine({ data, item, persist, setError }, v) {
  const { medicines, suppliers } = data;
  if (
    medicines.some(
      (m) =>
        m.id !== item?.id &&
        m.name.toLowerCase() === v.name.toLowerCase() &&
        m.batch.toLowerCase() === v.batch.toLowerCase(),
    )
  )
    return setError("This batch already exists for that medicine.");
  let nextSuppliers = suppliers;
  if (v.supplier === "new") {
    const existing = suppliers.find(s => s.name.toLowerCase() === v.newSupplier.toLowerCase());
    const supplier = existing ?? { id: Date.now(), name: v.newSupplier, city: "", email: "" };
    if (!existing) nextSuppliers = [supplier, ...suppliers];
    v.supplier = supplier.id;
    delete v.newSupplier;
  }
  const m = {
    ...v,
    id: item?.id || Date.now(),
    stock: +v.stock,
    limit: +v.limit,
    price: +v.price,
    supplier: +v.supplier,
  };
  await persist(
    {
      ...data,
      suppliers: nextSuppliers,
      medicines: item ? medicines.map((old) => (old.id === m.id ? m : old)) : [m, ...medicines],
    },
    item ? "Medicine updated" : "Medicine added",
  );
}
