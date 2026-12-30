import { randomBytes } from "node:crypto";
import { database } from "../database.js";
import { hashToken } from "./credentials.js";
import { readCookie, sessionCookie, sessionTtlMs, setSessionCookie } from "./cookies.js";

export function currentUser(req) {
  const token = readCookie(req, sessionCookie);
  if (!/^[a-f0-9]{64}$/.test(token)) return null;

  const tokenHash = hashToken(token);
  const session = database
    .prepare("SELECT user_id, expires_at FROM sessions WHERE token_hash = ?")
    .get(tokenHash);
  if (!session) return null;
  if (session.expires_at <= Date.now()) {
    database.prepare("DELETE FROM sessions WHERE token_hash = ?").run(tokenHash);
    return null;
  }

  const user = database.prepare("SELECT id, email FROM users WHERE id = ?").get(session.user_id);
  return user ? { ...user, tokenHash } : null;
}

export function createSession(userId, res) {
  const token = randomBytes(32).toString("hex");
  database
    .prepare("INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)")
    .run(hashToken(token), userId, Date.now() + sessionTtlMs);
  setSessionCookie(res, token);
}

export function requireAuth(req, res, next) {
  const user = currentUser(req);
  if (!user) return res.status(401).json({ error: "Please sign in to continue." });
  req.user = user;
  next();
}
