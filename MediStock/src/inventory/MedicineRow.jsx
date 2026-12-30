import React from "react";
import { dateText, rupees, statusOf } from "../data.js";
import Icon from "../ui/Icon.jsx";
import Product from "../ui/Product.jsx";

export default function MedicineRow({ m, compact, onOpen }) {
  return (
    <tr onClick={() => onOpen(m)}>
      <td>
        <button className="drug">
          <Product item={m} />
          <span>{m.name}<small>{m.batch}{compact && " · " + m.category}</small></span>
        </button>
      </td>
      {!compact && <td className="wide">{m.category}</td>}
      <td>
        <b>{m.stock}</b> <small>units</small>
      </td>
      {!compact && <td className="wide">{rupees(m.price)}</td>}
      <td className="wide">{dateText(m.expiry)}</td>
      <td>
        <span className={"badge " + statusOf(m).split(" ")[0]}>{statusOf(m)}</span>
      </td>
      <td className="wide">
        <Icon name="next" size={15} />
      </td>
    </tr>
  );
}
