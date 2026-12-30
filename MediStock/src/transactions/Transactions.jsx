import React from "react";
import Select from "../ui/Select.jsx";
import Pages from "../ui/Pages.jsx";
import History from "./History.jsx";
import Summary from "./Summary.jsx";

export default function Transactions({ navigation, transactions, listPage }) {
  const { screen, period, setPeriod, page, setPage } = navigation;
  return (
    <section className="panel list">
      <div className="between listhead">
        <h2>Transaction History</h2>
        <Select
          aria-label="Transaction period"
          value={period}
          onChange={(e) => {
            setPeriod(e.target.value);
            setPage(1);
          }}
          items={["Today", "Last 7 days", "Last 30 days"]}
        />
      </div>
      <Summary transactions={transactions} screen={screen} />
      <History items={listPage(transactions)} />
      <Pages page={page} setPage={setPage} total={transactions.length} />
    </section>
  );
}
