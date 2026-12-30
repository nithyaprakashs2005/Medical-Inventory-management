import React from "react";
import { alertFor } from "../data.js";
import Sidebar from "./Sidebar.jsx";
import Header from "./Header.jsx";
import Content from "./Content.jsx";

export default function Workspace({ data, navigation, demo, hasArchive, signOut }) {
  const { drawer, setDrawer } = navigation;
  const alertCount = data.medicines.filter(m => alertFor(m)).length;
  return (
    <>
      {drawer && (
        <button className="shade" aria-label="Close navigation" onClick={() => setDrawer(false)} />
      )}
      <Sidebar data={data} navigation={navigation} alertCount={alertCount} demo={demo} signOut={signOut} />
      <div className="workspace">
        <Header navigation={navigation} alertCount={alertCount} owner={data.owner} />
        {demo && (
          <div className="demo-note">
            <span><b>Sample inventory</b> Clears on exit or refresh.</span>
            <button className="link" onClick={signOut}>Exit demo</button>
          </div>
        )}
        <Content data={data} navigation={navigation} hasArchive={hasArchive} />
      </div>
    </>
  );
}
