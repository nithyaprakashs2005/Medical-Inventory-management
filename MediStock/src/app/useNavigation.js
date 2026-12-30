import { useState, useEffect, useRef } from "react";

export default function useNavigation() {
  const [screen, setScreen] = useState("Dashboard");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All categories");
  const [period, setPeriod] = useState("Last 30 days");
  const [page, setPage] = useState(1);
  const [modal, setModal] = useState(null);
  const [drawer, setDrawer] = useState(false);
  const search = useRef();
  const open = (title, item) => {
    setDrawer(false);
    setModal({ title, item });
  };
  function navigate(where, selection) {
    setScreen(where);
    setPage(1);
    setQuery("");
    setDrawer(false);
    setFilter(selection || (where === "Stock Alerts" ? "All alerts" : "All categories"));
    window.scrollTo(0, 0);
  }
  useEffect(() => {
    function key(e) {
      if (e.key === "Escape") setDrawer(false);
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k" && !modal) {
        e.preventDefault();
        search.current?.focus();
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [modal]);
  return {
    screen, navigate, modal, open, setModal, drawer, setDrawer, search,
    query, setQuery, filter, setFilter, period, setPeriod, page, setPage,
  };
}
