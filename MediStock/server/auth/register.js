import { randomBytes } from "node:crypto";
import { accountResponse, createAccount } from "../account.js";
import { scryptAsync, validEmail, validPassword } from "./credentials.js";
import { createSession } from "./sessions.js";

export async function register(req, res) {
  const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
  const password = req.body?.password;
  if (!validEmail(email)) return res.status(400).json({ error: "Enter a valid email address." });
  if (!validPassword(password))
    return res
      .status(400)
      .json({ error: "Use 8-128 characters; UTF-8 passwords must be at most 128 bytes." });

  const salt = randomBytes(16);
  const passwordHash = await scryptAsync(password, salt, 64);
  const user = createAccount(email, salt, passwordHash);
  if (!user) return res.status(409).json({ error: "An account with that email already exists." });

  createSession(user.id, res);
  res.status(201).json(accountResponse(user.id, user.email));
}
