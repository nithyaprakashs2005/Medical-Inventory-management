import { useState } from "react";
import { catalog } from "../data.js";

export default function useMedicineFields(item, medicines) {
  const [stock, setStock] = useState(item?.stock ?? "");
  const [category, setCategory] = useState(item?.category ?? "");
  const [price, setPrice] = useState(item?.price ?? "");
  const [limit, setLimit] = useState(item?.limit ?? "");
  const [supplier, setSupplier] = useState(item?.supplier ?? 0);
  const [copied, setCopied] = useState(false);
  const suggestions = new Map();
  for (const m of [...medicines, ...catalog]) {
    const key = m.name.toLowerCase() + "|" + m.category;
    if (!suggestions.has(key)) suggestions.set(key, m);
  }
  function fillDetails(m) {
    setCategory(m?.category ?? "");
    if (item) return;
    setCopied(!!m?.id);
    setPrice(m?.price ?? "");
    setLimit(m?.limit ?? "");
    setSupplier(m?.supplier ?? 0);
  }

  return {
    stock, setStock, category, setCategory, price, setPrice, limit, setLimit,
    supplier, setSupplier, copied, fillDetails, suggestions: [...suggestions.values()],
  };
}
