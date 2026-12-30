import React from "react";
import Field from "../ui/Field.jsx";

export default function SettingsFields({ data, demo, open, hasArchive }) {
  return (
    <>
      <Field label="Pharmacy name" field="shop" value={data.shop} maxLength="38" />
      <Field label="Location" field="location" value={data.location} maxLength="50" />
      <Field label="Administrator" field="owner" value={data.owner} maxLength="32" />
      <p>
        {demo ? "Demo changes are cleared on exit or refresh. " : "Your inventory is saved to your MediStock account. "}
        {demo && <button type="button" className="link" onClick={() => open("Reset Demo")}>
          Reset demo data
        </button>}
        {!demo && hasArchive && (
          <a className="link" href="/api/archive" download>Download previous inventory (JSON)</a>
        )}
      </p>
    </>
  );
}
