import React from "react";
import Icon from "../ui/Icon.jsx";
import Field from "../ui/Field.jsx";

export default function SupplierSelect({ supplier, setSupplier, suppliers }) {
  return (
    <>
      <label>
        Supplier
        <span className="select">
          <select name="supplier" value={supplier} onChange={e => setSupplier(e.target.value)}>
            <option value="0">Unassigned</option>
            <option value="new">+ Add a supplier</option>
            {suppliers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
          <Icon name="down" size={15} />
        </span>
      </label>
      {supplier === "new" && <Field label="Supplier name" field="newSupplier" placeholder="You can add contact details later" />}
    </>
  );
}
