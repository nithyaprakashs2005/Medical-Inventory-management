import { useState, useRef } from "react";

export default function useNotice() {
  const [notice, setNotice] = useState("");
  const [noticeError, setNoticeError] = useState(false);
  const timer = useRef();

  function notify(message, error = false) {
    setNotice(message);
    setNoticeError(error);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setNotice(""), 3500);
  }

  return { notice, noticeError, notify, clearNotice: () => setNotice("") };
}
