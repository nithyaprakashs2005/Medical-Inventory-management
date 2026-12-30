import React from "react";
import { alertFor, dateText } from "../data.js";
import Icon from "../ui/Icon.jsx";

export default function ExpiryList({ medicines, open, navigate }) {
  const upcoming = medicines.filter(m => alertFor(m, "Expiring soon"))
    .sort((a, b) => a.expiry.localeCompare(b.expiry)).slice(0, 3);
  return (
    <section className="panel expiry-list">
      <div className="between">
        <h2>Expiring soon</h2>
        <button className="link" onClick={() => navigate("Stock Alerts", "Expiring soon")}>
          View all <Icon name="arrow" size={16} />
        </button>
      </div>
      {upcoming.map(m => (
        <button key={m.id} className="between" onClick={() => open("Medicine Details", m)}>
          <span>{m.name}<small>{m.batch}</small></span>
          <time dateTime={m.expiry}>{dateText(m.expiry)}</time>
        </button>
      ))}
      {!upcoming.length && <p>No stock expires in the next 30 days.</p>}
    </section>
  );
}
