import React, { useState } from "react";
import { day } from "../data.js";
import Select from "../ui/Select.jsx";
import MovementChart from "./MovementChart.jsx";

export default function Movement({ history }) {
  const [period, setPeriod] = useState("7 days");
  const length = parseInt(period, 10);
  const days = Array.from({ length }, (_, i) => {
    const date = day(i - length + 1);
    const totals = { Sale: 0, Purchase: 0 };
    for (const entry of history) {
      if (entry.date === date) totals[entry.type] += entry.qty;
    }
    return { date, ...totals };
  });
  const peak = Math.max(...days.flatMap(d => [d.Sale, d.Purchase]));
  // Choose three even intervals, rounded up to a readable unit.
  const step = Math.max(1, 10 ** Math.floor(Math.log10(peak / 3)));
  const interval = Math.ceil(peak / (3 * step)) * step;
  const max = interval * 3;
  return (
    <section className="panel movement">
      <div className="between">
        <h2>Stock movement</h2>
        <Select aria-label="Stock movement period" items={["7 days", "14 days"]}
          value={period} onChange={(e) => setPeriod(e.target.value)} />
      </div>
      <div className="legend">
        <span>Purchased</span><span>Sold</span>Units
      </div>
      {peak === 0 ? (
        <p className="empty">No stock movement in the last {period}.</p>
      ) : (
        <MovementChart days={days} max={max} interval={interval} />
      )}
    </section>
  );
}
