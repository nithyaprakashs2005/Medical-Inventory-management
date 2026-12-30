import React from "react";
import Icon from "../ui/Icon.jsx";

export default function Profile({ owner, open }) {
  return (
    <button
      className="profile"
      aria-label="Profile settings"
      onClick={() => open("Settings")}
    >
      <span className="avatar">
        {(owner || "My Account")
          .split(/\s+/)
          .slice(0, 2)
          .map((x) => x[0])
          .join("")
          .toUpperCase()}
      </span>
      <span className="user">
        {owner || "My account"}
        <small>Administrator</small>
      </span>
      <Icon name="down" size={17} />
    </button>
  );
}
