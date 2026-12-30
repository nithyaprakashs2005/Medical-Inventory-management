import React from "react";
import Icon from "../ui/Icon.jsx";
import Profile from "./Profile.jsx";
import Search from "./Search.jsx";

export default function Header({ navigation, alertCount, owner }) {
  const { setDrawer, navigate, open } = navigation;
  return (
    <header>
      <button className="mobile" aria-label="Open navigation" onClick={() => setDrawer(true)}>
        <Icon name="menu" />
      </button>
      <Search navigation={navigation} />
      <button
        className="notification"
        aria-label="View stock alerts"
        onClick={() => navigate("Stock Alerts")}
      >
        <Icon name="bell" size={23} />
        {alertCount > 0 && <i />}
      </button>
      <Profile owner={owner} open={open} />
    </header>
  );
}
