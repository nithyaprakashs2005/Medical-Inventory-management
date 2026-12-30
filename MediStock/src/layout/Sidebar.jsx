import React from "react";
import Icon from "../ui/Icon.jsx";
import Brand from "../ui/Brand.jsx";

export default function Sidebar({ data, navigation, alertCount, demo, signOut }) {
  const { screen, navigate, open, drawer } = navigation;
  const nav = (name) => (
    <button
      key={name}
      className={screen === name ? "active" : ""}
      onClick={() => (name === "Settings" ? open(name) : navigate(name))}
    >
      <Icon name={name} />
      {name}
      {name === "Stock Alerts" && alertCount > 0 && <span className="count">{alertCount}</span>}
    </button>
  );
  return (
    <aside className={drawer ? "show" : ""}>
      <button className="brand" onClick={() => navigate("Dashboard")}><Brand /></button>
      <nav>
        <h4>Main menu</h4>
        {["Dashboard", "Inventory", "Sales", "Purchases", "Suppliers"].map(nav)}
        <h4>Management</h4>
        {["Stock Alerts", "Reports", "Settings"].map(nav)}
      </nav>
      <button className="pharmacy" onClick={() => open("Settings")}>
        <strong>{data.shop || "Set up pharmacy"}</strong>
        <span>
          <Icon name="pin" size={15} />
          {data.location || "Add location"}
        </span>
      </button>
      <button className="signout" onClick={signOut}>
        <Icon name="exit" size={18} />{demo ? "Exit demo" : "Sign out"}
      </button>
    </aside>
  );
}
