import React from "react";
import Icon from "./Icon.jsx";

export default function Toast({ notice, noticeError }) {
  return (
    <div className={"toast" + (noticeError ? " error" : "")} role={noticeError ? "alert" : "status"}>
      <Icon name={noticeError ? "close" : "check"} />
      {notice}
    </div>
  );
}
