import React from "react";
import Brand from "../ui/Brand.jsx";
import Showcase from "./Showcase.jsx";
import useLogin from "./useLogin.js";
import Credentials from "./Credentials.jsx";
import LoginOptions from "./LoginOptions.jsx";

export default function Login({ onLogin, onDemo, authError }) {
  const login = useLogin(onLogin);
  const { registering } = login;
  return (
    <main className="login-page">
      <div className="access">
        <Brand />
        <section className="login-panel">
          <h1>{registering ? "Create your account" : "Welcome back"}</h1>
          <p>{registering ? "Start with an empty inventory and add your first batch." : "Sign in to manage your pharmacy inventory."}</p>
          {authError ? (
            <div className="offline">
              <p role="alert">Can’t connect to MediStock. Check that the server is running.</p>
              <button className="btn primary" onClick={() => window.location.reload()}>Retry connection</button>
            </div>
          ) : (
            <Credentials login={login} />
          )}
          <LoginOptions login={login} authError={authError} onDemo={onDemo} />
        </section>
        <small className="copyright">© {new Date().getFullYear()} MediStock</small>
      </div>
      <Showcase />
    </main>
  );
}
