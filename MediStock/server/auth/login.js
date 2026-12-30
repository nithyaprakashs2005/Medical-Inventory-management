import { timingSafeEqual } from "node:crypto";
import { database } from "../database.js";
import { accountResponse } from "../account.js";
import { scryptAsync, validEmail } from "./credentials.js";
import { createSession } from "./sessions.js";

export async function login(req, res) {
  const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
  const password = req.body?.password;
  if (!validEmail(email) || typeof password !== "string" || password.length === 0)
    return res.status(400).json({ error: "Enter your email and password." });

  const user = database
    .prepare("SELECT id, email, password_salt, password_hash FROM users WHERE email = ?")
    .get(email);
  if (!user) return res.status(401).json({ error: "Email or password is incorrect." });

  const expected = Buffer.from(user.password_hash, "hex");
  const actual = await scryptAsync(password, Buffer.from(user.password_salt, "hex"), expected.length);
  if (expected.length !== actual.length || !timingSafeEqual(expected, actual))
    return res.status(401).json({ error: "Email or password is incorrect." });

  createSession(user.id, res);
  res.json(accountResponse(user.id, user.email));
}
