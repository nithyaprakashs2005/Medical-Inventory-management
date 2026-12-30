import React from "react";
import MedicineRow from "./MedicineRow.jsx";

export default function MedicineTable({ items, onOpen, compact }) {
  return (
    <div className="scroll">
      <table className={"medicines" + (compact ? " compact" : "")}>
        <thead>
          <tr>
            <th>Medicine</th>
            {!compact && <th className="wide">Category</th>}
            <th>Stock</th>
            {!compact && <th className="wide">Unit price</th>}
            <th className="wide">Expiry date</th>
            <th>Status</th>
            <th aria-label="Details" className="wide" />
          </tr>
        </thead>
        <tbody>
          {items.map((m) => (
            <MedicineRow key={m.id} m={m} compact={compact} onOpen={onOpen} />
          ))}
        </tbody>
      </table>
      {!items.length && <div className="empty">No medicines match this view.</div>}
    </div>
  );
}
