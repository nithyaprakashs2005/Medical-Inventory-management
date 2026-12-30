import React, { useState } from "react";
import Dialog from "../ui/Dialog.jsx";
import submitEditor from "./submitEditor.js";
import useTransaction from "./useTransaction.js";
import MedicineDetails from "./MedicineDetails.jsx";
import EditorFields from "./EditorFields.jsx";
import EditorFooter from "./EditorFooter.jsx";

export default function Editor({ modal, data, open, close, save, demo, hasArchive }) {
  const { title, item } = modal;
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const transaction = useTransaction(title, item, data);

  async function persist(next, message) {
    setSaving(true);
    try {
      await save(next, message);
    } catch (error) {
      setError(error.message);
      setSaving(false);
    }
  }
  if (title === "Medicine Details") {
    return <MedicineDetails item={item} supplierName={transaction.supplierName} open={open} close={close} />;
  }
  const context = { title, item, data, demo, transaction, saving, persist, setError };
  const destructive = ["Delete Medicine", "Reset Demo"].includes(title);
  return (
    <Dialog title={title} close={close}>
      <form onSubmit={e => submitEditor(e, context)}>
        <EditorFields title={title} item={item} data={data} open={open}
          demo={demo} hasArchive={hasArchive} destructive={destructive} transaction={transaction} />
        {error && <div role="alert">{error}</div>}
        <EditorFooter title={title} close={close} destructive={destructive}
          disabled={saving || (transaction.recording && !transaction.chosen)} />
      </form>
    </Dialog>
  );
}
