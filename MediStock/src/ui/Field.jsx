import React from "react";

export default function Field({ label, field, value = "", type = "text", ...props }) {
  return (
    <label>
      {label}
      <input type={type} name={field} defaultValue={value} required maxLength="80" {...props} />
    </label>
  );
}
