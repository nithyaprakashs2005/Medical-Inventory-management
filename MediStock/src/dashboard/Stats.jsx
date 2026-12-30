import React from "react";
import Icon from "../ui/Icon.jsx";
import inventoryMetrics from "./inventoryMetrics.js";

export default function Stats({ medicines, screen, navigate }) {
  const metrics = inventoryMetrics(medicines);
  return (
    <div className="panel stats">
      {metrics.map(([label, num, go, icon, selection]) => (
        <button
          className="metric"
          key={label}
          onClick={() => {
            if (go === screen) navigate("Inventory");
            else navigate(go, selection);
          }}
        >
          <span><Icon name={icon} size={18} />{label}</span>
          <strong>{num}</strong>
        </button>
      ))}
    </div>
  );
}
