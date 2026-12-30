import React from "react";
import { dateText, rupees } from "../data.js";

export default function History({ items }) {
  return (
    <div className="scroll">
      <table>
        <thead>
          <tr>
            {["Date", "Type", "Medicine Name", "Batch No.", "Quantity", "Unit price", "Total"].map(
              (h) => (
                <th key={h}>{h}</th>
              ),
            )}
          </tr>
        </thead>
        <tbody>
          {items.map((h, i) => (
            <tr key={i}>
              <td>{dateText(h.date)}</td>
              <td>{h.type}</td>
              <td>
                <b>{h.name}</b>
              </td>
              <td>{h.batch}</td>
              <td>{h.qty}</td>
              <td>{rupees(h.price)}</td>
              <td>{rupees(h.qty * h.price)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {!items.length && <div className="empty">No transactions in this period.</div>}
    </div>
  );
}
