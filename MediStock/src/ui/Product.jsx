import React from "react";
import Icon from "./Icon.jsx";

// Illustrative dosage forms, never used for identification.
export default function Product({ item }) {
  const { category, name } = item;
  let cell;
  if (category === "Tablets") cell = /cetirizine|ibuprofen|folic|iron/i.test(name) ? 3 : 0;
  else if (category === "Capsules")
    cell = /vitamin [ed]|oil|omega/i.test(name) ? 8 : /omeprazole|doxycycline/i.test(name) ? 4 : 1;
  else if (category === "Syrups") cell = 2;
  else if (category === "Injections") cell = 5;
  else if (/drops/i.test(name)) cell = 7;
  else if (/powder|sachet/i.test(name)) cell = 6;
  return (
    <span className="product" aria-hidden="true" title="Illustrative image">
      {cell == null ? <Icon name="Inventory" /> : (
        <span style={{backgroundPosition: (cell % 3) * 50 + "% " + Math.floor(cell / 3) * 50 + "%"}} />
      )}
    </span>
  );
}
