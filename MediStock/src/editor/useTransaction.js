import { useState } from "react";
import { day } from "../data.js";

export default function useTransaction(title, item, { medicines, suppliers }) {
  const [pick, setPick] = useState(item?.id || "");
  const chosen = medicines.find((m) => m.id === +pick);
  const [qty, setQty] = useState(1);
  const [price, setPrice] = useState(chosen?.price ?? "");
  const isSale = title === "Record Sale";
  const recording = title.startsWith("Record");
  const available = recording ? medicines.filter(m => m.expiry >= day() && (!isSale || m.stock > 0))
    .sort((a, b) => a.expiry.localeCompare(b.expiry)) : [];
  const supplierName = (id) => suppliers.find((s) => s.id === id)?.name || "Unassigned";

  return {
    chosen, qty, setQty, price, setPrice, setPick,
    isSale, recording, available, supplierName,
  };
}
