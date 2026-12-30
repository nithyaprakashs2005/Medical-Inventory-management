import React from "react";
import { dateText, rupees, statusOf } from "../data.js";
import Product from "../ui/Product.jsx";
import Dialog from "../ui/Dialog.jsx";
import MedicineActions from "./MedicineActions.jsx";

export default function MedicineDetails({ item, supplierName, open, close }) {
  return (
    <Dialog title="Medicine Details" close={close}>
      <h3 className="drug">
        <Product item={item} />
        <span>{item.name}<small>Illustrative image only</small></span>
      </h3>
      <dl>
        {Object.entries({
          "Batch number": item.batch,
          Category: item.category,
          "Expiry date": dateText(item.expiry),
          "Available stock": item.stock + " units",
          "Reorder level": item.limit + " units",
          "Unit price": rupees(item.price),
          Supplier: supplierName(item.supplier),
          Status: statusOf(item),
        }).map(([k, v]) => (
          <div className="between" key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <MedicineActions item={item} open={open} />
    </Dialog>
  );
}
