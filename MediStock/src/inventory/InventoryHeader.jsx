import React from "react";
import { categories } from "../data.js";
import Icon from "../ui/Icon.jsx";
import Select from "../ui/Select.jsx";

export default function InventoryHeader({ navigation }) {
  const { screen, navigate, filter, setFilter, setPage } = navigation;
  const dashboard = screen === "Dashboard";
  const inventory = screen === "Inventory";
  const alerts = screen === "Stock Alerts";
  return (
    <div className="between listhead">
      <h2>
        {dashboard ? "Inventory overview" : inventory ? "Medicines" : "Attention needed"}
      </h2>
      {dashboard ? (
        <button className="link" onClick={() => navigate("Inventory")}>
          View all <Icon name="arrow" size={16} />
        </button>
      ) : (
        <Select
          aria-label="Filter inventory"
          items={
            alerts
              ? ["All alerts", "Low stock", "Expiring soon", "Expired"]
              : ["All categories", ...categories]
          }
          value={filter}
          onChange={(e) => {
            setFilter(e.target.value);
            setPage(1);
          }}
        />
      )}
    </div>
  );
}
