import React from "react";

export default function EditorFooter({ title, close, destructive, disabled }) {
  return (
    <footer className="row">
      <button className="btn" type="button" onClick={close}>
        Cancel
      </button>
      <button className={"btn primary " + (destructive ? "red" : "")} type="submit"
        disabled={disabled}>
        {title.startsWith("Edit") || title === "Settings" ? "Save Changes" : title}
      </button>
    </footer>
  );
}
