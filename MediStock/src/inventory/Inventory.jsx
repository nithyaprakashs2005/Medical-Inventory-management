import React from "react";
import MedicineTable from "./MedicineTable.jsx";
import Pages from "../ui/Pages.jsx";
import Movement from "../dashboard/Movement.jsx";
import ExpiryList from "../dashboard/ExpiryList.jsx";
import InventoryHeader from "./InventoryHeader.jsx";
import EmptyInventory from "./EmptyInventory.jsx";

export default function Inventory({ medicines, history, navigation, rows, listPage, hasArchive }) {
  const { screen, navigate, open, page, setPage } = navigation;
  const dashboard = screen === "Dashboard";
  const alerts = screen === "Stock Alerts";
  return (
    <div className={dashboard ? "overview" : "directory"}>
      <section className="panel list">
        <InventoryHeader navigation={navigation} />
        {alerts && (
          <p>
            Low stock means at or below the reorder level. Expiring soon covers the next 30
            days.
          </p>
        )}
        {!medicines.length && !alerts ? (
          <EmptyInventory hasArchive={hasArchive} open={open} />
        ) : <MedicineTable
          compact={dashboard}
          items={dashboard ? medicines.slice(0, 7) : listPage(rows)}
          onOpen={(m) => open("Medicine Details", m)}
        />}
        {!dashboard && rows.length > 0 && <Pages page={page} setPage={setPage} total={rows.length} />}
      </section>
      {dashboard && (
        <div className="insights">
          <Movement history={history} />
          <ExpiryList medicines={medicines} navigate={navigate} open={open} />
        </div>
      )}
    </div>
  );
}
