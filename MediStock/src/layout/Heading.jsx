import React from "react";
import Icon from "../ui/Icon.jsx";

export default function Heading({ screen, open, exportRecords }) {
  const action = {
    Dashboard: "Add Medicine",
    Inventory: "Add Medicine",
    Sales: "Record Sale",
    Purchases: "Record Purchase",
    Suppliers: "Add Supplier",
  }[screen];
  return (
    <div className="between heading">
      <div>
        <h1>{screen}</h1>
        <span className="date">
          <Icon name="calendar" size={16} />
          {new Date().toLocaleDateString("en-GB", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </span>
      </div>
      <div className="row">
        <button className="btn" onClick={exportRecords}>
          <Icon name="download" size={18} />
          Export
        </button>
        {action && (
          <button className="btn primary" onClick={() => open(action)}>
            <Icon name="plus" size={19} />
            {action}
          </button>
        )}
      </div>
    </div>
  );
}
