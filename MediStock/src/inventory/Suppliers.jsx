import React from "react";
import Icon from "../ui/Icon.jsx";

export default function Suppliers({ suppliers, medicines, open }) {
  return (
    <section className="panel list">
      <div className="listhead">
        <h2>Supplier Directory</h2>
      </div>
      <div className="scroll">
        <table>
          <thead>
            <tr>
              {["Supplier", "City", "Email", "Batches", "Edit"].map(label => <th key={label}>{label}</th>)}
            </tr>
          </thead>
          <tbody>
            {suppliers.map((s) => (
              <tr key={s.id}>
                <td>
                  <b>{s.name}</b>
                </td>
                <td>{s.city || "—"}</td>
                <td>{s.email || "—"}</td>
                <td>{medicines.filter((m) => m.supplier === s.id).length}</td>
                <td>
                  <button className="more" aria-label={"Edit " + s.name} onClick={() => open("Edit Supplier", s)}>
                    <Icon name="edit" size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!suppliers.length && <p className="empty">Add a supplier here or when registering a medicine.</p>}
    </section>
  );
}
