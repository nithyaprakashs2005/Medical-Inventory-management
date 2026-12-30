export default async function saveSupplier({ data, item, persist, setError }, v) {
  const { suppliers } = data;
  if (suppliers.some((s) => s.id !== item?.id && s.name.toLowerCase() === v.name.toLowerCase()))
    return setError("This supplier already exists.");
  const s = { ...v, id: item?.id || Date.now() };
  await persist(
    {
      ...data,
      suppliers: item ? suppliers.map((old) => (old.id === s.id ? s : old)) : [s, ...suppliers],
    },
    "Supplier saved",
  );
}
