import { useState, useEffect } from "react";
import { getSession } from "../api.js";

export default function useSession(loadAccount) {
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState("");
  useEffect(() => {
    let active = true;
    getSession()
      .then((session) => {
        if (active && session.authenticated) {
          loadAccount(session);
        }
      })
      .catch((error) => {
        if (active) setAuthError(error.message);
      })
      .finally(() => {
        if (active) setAuthReady(true);
      });
    return () => {
      active = false;
    };
  }, []);
  return { authReady, authError };
}
