import React from "react";
import Icon from "../ui/Icon.jsx";

export default function LoginOptions({ login, onDemo, authError }) {
  const { registering, busy, switchMode } = login;
  return (
    <>
      {!registering && (
        <>
          <div className="separator">or</div>
          <button className="btn try" disabled={busy} onClick={onDemo}>
            <Icon name="demo" size={19} />Try live demo
          </button>
        </>
      )}
      {!authError && (
        <p className="switch">
          {registering ? "Already have an account?" : "New to MediStock?"}{" "}
          <button className="link" disabled={busy} onClick={switchMode}>
            {registering ? "Sign in" : "Create an account"}
          </button>
        </p>
      )}
    </>
  );
}
