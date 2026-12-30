import { database } from "./database.js";
import { accountResponse } from "./account.js";
import { currentUser, requireAuth } from "./auth/sessions.js";
import { clearSessionCookie, readCookie, sessionCookie } from "./auth/cookies.js";
import { hashToken } from "./auth/credentials.js";
import { login } from "./auth/login.js";
import { register } from "./auth/register.js";
import { downloadArchive, saveInventory } from "./inventoryRoutes.js";

export function registerRoutes(app) {
  app.get("/api/health", (_req, res) => res.json({ ok: true }));

  app.get("/api/session", (req, res) => {
    const user = currentUser(req);
    if (!user) return res.json({ authenticated: false });
    res.json(accountResponse(user.id, user.email));
  });

  app.post("/api/auth/register", register);
  app.post("/api/auth/login", login);
  app.post("/api/auth/logout", (req, res) => {
    const token = readCookie(req, sessionCookie);
    if (/^[a-f0-9]{64}$/.test(token))
      database.prepare("DELETE FROM sessions WHERE token_hash = ?").run(hashToken(token));
    clearSessionCookie(res);
    res.status(204).end();
  });

  app.get("/api/archive", requireAuth, downloadArchive);
  app.put("/api/data", requireAuth, saveInventory);
}
