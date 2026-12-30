import { useState } from "react";

export default function useLogin(onLogin) {
  const [registering, setRegistering] = useState(false);
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    const credentials = Object.fromEntries(new FormData(e.currentTarget));
    setError("");
    setBusy(true);
    try {
      await onLogin(registering ? "register" : "login", credentials);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  function switchMode() {
    setRegistering(!registering);
    setVisible(false);
    setError("");
  }

  return { registering, visible, setVisible, error, busy, submit, switchMode };
}
