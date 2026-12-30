import React from "react";
import Field from "../ui/Field.jsx";
import MedicineFields from "./MedicineFields.jsx";
import SettingsFields from "./SettingsFields.jsx";
import TransactionFields from "./TransactionFields.jsx";

export default function EditorFields({ title, item, data, destructive, demo, hasArchive, open, transaction }) {
  if (["Add Medicine", "Edit Medicine"].includes(title)) {
    return <MedicineFields item={item} medicines={data.medicines} suppliers={data.suppliers} />;
  }
  if (destructive) {
    return (
      <p>
        {title === "Reset Demo"
          ? "Replace the current inventory, suppliers, transactions and settings with sample records?"
          : "Remove " +
            item.name +
            " (batch " +
            item.batch +
            ") from inventory? Its transaction history will be kept."}
      </p>
    );
  }
  if (title === "Settings") {
    return <SettingsFields data={data} demo={demo} open={open} hasArchive={hasArchive} />;
  }
  if (title.includes("Supplier")) {
    return (
      <>
        <Field label="Supplier name" field="name" value={item?.name} />
        <Field label="City" field="city" value={item?.city} />
        <Field label="Email" field="email" type="email" value={item?.email} />
      </>
    );
  }
  return <TransactionFields transaction={transaction} open={open} />;
}
