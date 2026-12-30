import React from "react";
import Icon from "../ui/Icon.jsx";

export default function EmptyInventory({ open, hasArchive }) {
  return (
    <div className="entry-start">
      <Icon name="Inventory" size={34} />
      <h3>Add your first batch</h3>
      <p>Choose a medicine, then enter the batch details and the number of units on your shelf.</p>
      <button className="btn primary" onClick={() => open("Add Medicine")}>
        <Icon name="plus" size={17} />Add Medicine
      </button>
      {hasArchive && (
        <small>Sample records are excluded from your totals.{" "}
          <a href="/api/archive" download>Download previous inventory</a>
        </small>
      )}
    </div>
  );
}
