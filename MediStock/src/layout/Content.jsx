import React from "react";
import Stats from "../dashboard/Stats.jsx";
import Heading from "./Heading.jsx";
import filterRecords from "../app/filterRecords.js";
import exportCsv from "../app/exportCsv.js";
import Inventory from "../inventory/Inventory.jsx";
import Transactions from "../transactions/Transactions.jsx";
import Suppliers from "../inventory/Suppliers.jsx";

export default function Content({ data, navigation, hasArchive }) {
  const { screen, navigate, open } = navigation;
  const { medicines, suppliers, history } = data;
  const { rows, transactions, listPage } = filterRecords(data, navigation);
  const exportRecords = () => exportCsv(screen, rows, transactions, suppliers);
  const dashboard = screen === "Dashboard";
  const reports = screen === "Reports";

  return (
    <main>
      <Heading screen={screen} open={open} exportRecords={exportRecords} />
      {(dashboard || reports) && <Stats medicines={medicines} screen={screen} navigate={navigate} />}
      {(dashboard || screen === "Inventory" || screen === "Stock Alerts") && (
        <Inventory medicines={medicines} history={history} navigation={navigation}
          rows={rows} listPage={listPage} hasArchive={hasArchive} />
      )}
      {(reports || screen === "Sales" || screen === "Purchases") && (
        <Transactions navigation={navigation} transactions={transactions} listPage={listPage} />
      )}
      {screen === "Suppliers" && (
        <Suppliers suppliers={suppliers} medicines={medicines} open={open} />
      )}
    </main>
  );
}
