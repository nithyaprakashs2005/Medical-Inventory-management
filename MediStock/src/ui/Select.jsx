import React from "react";
import Icon from "./Icon.jsx";

export default function Select({ items, ...props }) {
  return (
    <span className="select">
      <select {...props}>
        {items.map((item) => (
          <option key={item}>{item}</option>
        ))}
      </select>
      <Icon name="down" size={15} />
    </span>
  );
}
