import React from "react";
import { dateText } from "../data.js";
import Product from "../ui/Product.jsx";
import MedicinePicker from "../picker/MedicinePicker.jsx";
import TransactionAmount from "./TransactionAmount.jsx";

export default function TransactionFields({ transaction, open }) {
  const { available, chosen, isSale, setPick, setPrice, setQty, supplierName } = transaction;
  return (
    <>
      {available.length ? (
        <MedicinePicker batches initial={chosen} options={available}
          onType={() => { setPick(""); setPrice(""); }}
          onPick={m => { setPick(m.id); setPrice(m.price); setQty(1); }} />
      ) : (
        <div className="entry-start">
          <h3>{isSale ? "No batches available for sale" : "Add a batch first"}</h3>
          <p>{isSale ? "Sales require stock in an unexpired batch." : "Register the medicine and its opening stock."}</p>
          <button type="button" className="btn" onClick={() => open("Add Medicine")}>Add Medicine</button>
        </div>
      )}
      {chosen ? (
        <div className="drug">
          <Product item={chosen} />
          <small>{chosen.stock} units in stock · {supplierName(chosen.supplier)}<br />
            Expires {dateText(chosen.expiry)}</small>
        </div>
      ) : available.length > 0 && (
        <small>
          {isSale
            ? "Only unexpired, in-stock batches are shown."
            : "For a new batch, add a medicine in Inventory first."}
        </small>
      )}
      {chosen && <TransactionAmount transaction={transaction} />}
    </>
  );
}
