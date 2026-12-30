import React from "react";
import { rupees } from "../data.js";
import Quantity from "../ui/Quantity.jsx";

export default function TransactionAmount({ transaction }) {
  const { chosen, qty, setQty, price, setPrice, isSale } = transaction;
  return (
    <>
      <div className="formgrid">
        <Quantity label="Quantity" value={qty} change={setQty} min={1}
          max={isSale ? chosen.stock : 9999999 - chosen.stock}
          choices={isSale ? [1, 5, 10] : [10, 50, 100]} />
        <label>
          Unit price (₹)
          <input
            type="number"
            required
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            min="0.01"
            step="0.01"
            max="9999999"
          />
        </label>
      </div>
      <div className="between amount">
        Total <strong>{rupees(qty * price)}</strong>
      </div>
    </>
  );
}
