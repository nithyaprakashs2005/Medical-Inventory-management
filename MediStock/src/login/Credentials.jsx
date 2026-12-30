import React from "react";
import Icon from "../ui/Icon.jsx";

export default function Credentials({ login }) {
  const { registering, visible, setVisible, error, busy, submit } = login;
  return (
    <form onSubmit={submit} key={String(registering)}>
      <div>
        <label htmlFor="email">Email address</label>
        <div className="input-box">
          <Icon name="mail" size={19} />
          <input id="email" type="email" name="email" placeholder="you@pharmacy.com"
            required autoComplete="username" maxLength="254" />
        </div>
      </div>
      <div>
        <label htmlFor="password">Password</label>
        <div className="input-box">
          <Icon name="lock" size={19} />
          <input id="password" name="password" required type={visible ? "text" : "password"}
            autoComplete={registering ? "new-password" : "current-password"}
            placeholder={registering ? "8+ characters" : "Your password"}
            minLength="8" maxLength="128" />
          <button type="button" aria-label={visible ? "Hide password" : "Show password"}
            onClick={() => setVisible(!visible)}>
            <Icon name={visible ? "hidden" : "eye"} size={20} />
          </button>
        </div>
      </div>
      {error && <div role="alert">{error}</div>}
      <button className="btn primary" type="submit" disabled={busy}>
        {busy ? "Please wait…" : registering ? "Create account" : "Sign in"}
        <Icon name="arrow" size={19} />
      </button>
    </form>
  );
}
