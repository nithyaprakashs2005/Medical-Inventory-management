import React from "react";
import { day } from "../data.js";
import Icon from "../ui/Icon.jsx";

export default function MedicineActions({ item, open }) {
  return (
    <div className="row wrap">
      <button className="btn danger" onClick={() => open("Delete Medicine", item)}>
        <Icon name="trash" size={17} />
        Delete
      </button>
      <button className="btn" onClick={() => open("Edit Medicine", item)}>
        Edit
      </button>
      <button
        className="btn"
        disabled={item.expiry < day()}
        onClick={() => open("Record Purchase", item)}
      >
        Restock
      </button>
      <button
        className="btn primary"
        disabled={!item.stock || item.expiry < day()}
        onClick={() => open("Record Sale", item)}
      >
        Record Sale
      </button>
    </div>
  );
}
