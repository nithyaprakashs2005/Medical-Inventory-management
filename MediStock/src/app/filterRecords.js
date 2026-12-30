import { alertFor, day } from "../data.js";

export default function filterRecords({ medicines, history }, navigation) {
  const { screen, query, filter, page, period } = navigation;
  const alerts = screen === "Stock Alerts";
  const reports = screen === "Reports";
  const rows = medicines.filter(
    (m) =>
      (m.name + " " + m.batch + " " + m.category)
        .toLowerCase()
        .includes(query.trim().toLowerCase()) &&
      (alerts ? alertFor(m, filter) : filter === "All categories" || m.category === filter),
  );
  if (alerts && ["Expiring soon", "Expired"].includes(filter))
    rows.sort((a, b) => a.expiry.localeCompare(b.expiry));
  const transactions = history.filter(
    (h) =>
      (reports || h.type + "s" === screen) &&
      h.date >= day(period === "Today" ? 0 : period === "Last 7 days" ? -6 : -29),
  );
  const listPage = (items) => items.slice((page - 1) * 10, page * 10);
  return { rows, transactions, listPage };
}
