import React from "react";
import { dateText, rupees } from "../data.js";
import Product from "../ui/Product.jsx";

export default function MedicineOptions({ matches, active, choose, label, batches }) {
  return (
    <div className="choices" role="listbox" id="medicine-options" aria-label={label}>
      {matches.map((m, i) => (
        <button type="button" key={m.id ?? m.category + m.name} tabIndex={-1}
          role="option" id={"choice-" + i} aria-selected={active === i}
          onMouseDown={e => e.preventDefault()} onClick={() => choose(m)}>
          <Product item={m} />
          <span>{m.name}
            <small>{batches ? m.batch + " · Exp. " + dateText(m.expiry) : m.category}</small>
          </span>
          <small>{batches ? m.stock + " left" : m.id ? "Saved · " + rupees(m.price) : ""}</small>
        </button>
      ))}
      {!matches.length && <small>{batches ? "No available batches match." : "New medicine. Choose the category below."}</small>}
    </div>
  );
}
