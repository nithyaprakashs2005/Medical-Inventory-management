import React from "react";

export default function Quantity({ label, field, value, change, choices, min = 0, max = 9999999 }) {
  return (
    <div>
      <label>
        {label}
        <input type="number" inputMode="numeric" name={field} value={value} required
          min={min} max={max} placeholder="Enter units" onChange={e => change(e.target.value)} />
      </label>
      <div className="quick-values" role="group" aria-label={label + " presets"}>
        {choices.map(n => (
          <button key={n} type="button" aria-pressed={String(value) === String(n)}
            disabled={n > max} onClick={() => change(n)}>{n}</button>
        ))}
      </div>
    </div>
  );
}
