import React from "react";
import Icon from "../ui/Icon.jsx";

export default function Search({ navigation }) {
  const { search, screen, query, setQuery, navigate, setPage } = navigation;
  return (
    <div className="search">
      <Icon name="search" />
      <input
        ref={search}
        placeholder="Search medicines, batches..."
        aria-label="Search medicines and batches"
        value={query}
        onChange={(e) => {
          if (screen !== "Inventory" && screen !== "Stock Alerts") navigate("Inventory");
          setQuery(e.target.value);
          setPage(1);
        }}
      />
      {query ? (
        <button aria-label="Clear search" onClick={() => setQuery("")}>
          <Icon name="close" size={17} />
        </button>
      ) : (
        <kbd>Ctrl K</kbd>
      )}
    </div>
  );
}
