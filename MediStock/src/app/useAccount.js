import { useState, useRef } from "react";
import { demoData } from "../data.js";
import { authenticate, saveData, signOut as endSession } from "../api.js";
import useSession from "./useSession.js";

export default function useAccount() {
  const [data, setData] = useState(null);
  const [demo, setDemo] = useState(false);
  const [hasArchive, setHasArchive] = useState(false);
  const revision = useRef(null);
  function loadAccount(session) {
    setHasArchive(!!session.hasArchive);
    revision.current = session.revision;
    setData(session.data);
  }
  const { authReady, authError } = useSession(loadAccount);
  function onDemo() {
    setData(demoData());
    setDemo(true);
  }
  async function onLogin(mode, credentials) {
    const session = await authenticate(mode, credentials);
    loadAccount(session);
  }
  async function saveAccount(next) {
    if (!demo) {
      const result = await saveData(next, revision.current);
      revision.current = result.revision;
    }
    setData(next);
  }
  async function logout() {
    if (!demo) await endSession();
    setDemo(false);
    setHasArchive(false);
    revision.current = null;
    setData(null);
  }
  return { authReady, authError, data, demo, hasArchive, onDemo, onLogin, saveAccount, logout };
}
