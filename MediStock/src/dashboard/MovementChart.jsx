import React from "react";
import { dateText } from "../data.js";

export default function MovementChart({ days, max, interval }) {
  return (
    <div className="chart">
      <div className="scale" aria-hidden="true">
        {[3, 2, 1, 0].map(i => (
          <span key={i}>{(i * interval).toLocaleString("en-IN", {notation: "compact"})}</span>
        ))}
      </div>
      {days.map(({ date, Sale, Purchase }, i) => (
        <div key={date} tabIndex={0} className="bars"
          aria-label={dateText(date) + ", " + Purchase + " purchased, " + Sale + " sold"}>
          <i style={{height: Purchase / max * 100 + "%"}} />
          <i style={{height: Sale / max * 100 + "%"}} />
          <span>{days.length === 7
            ? new Date(date + "T00:00:00").toLocaleDateString("en-GB", { weekday: "short" })
            : i % 2 ? date.slice(-2) : ""}</span>
          <div className="tip" aria-hidden="true">
            {dateText(date)}<br />{Purchase} in · {Sale} out
          </div>
        </div>
      ))}
    </div>
  );
}
