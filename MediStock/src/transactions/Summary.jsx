import React from "react";
import { rupees } from "../data.js";

export default function Summary({ transactions, screen }) {
  const reports = screen === "Reports";
  return (
    <div className="summary">
      {["Sale", "Purchase"].map(
        (type) =>
          (reports || screen === type + "s") && (
            <span key={type}>
              {type}s{" "}
              <strong>
                {rupees(
                  transactions
                    .filter((t) => t.type === type)
                    .reduce((a, h) => a + h.qty * h.price, 0),
                )}
              </strong>
            </span>
          ),
      )}
    </div>
  );
}
