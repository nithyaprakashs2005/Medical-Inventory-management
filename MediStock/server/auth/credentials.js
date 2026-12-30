import { createHash, scrypt } from "node:crypto";
import { promisify } from "node:util";

export const scryptAsync = promisify(scrypt);

export function hashToken(token) {
  return createHash("sha256").update(token).digest("hex");
}

export function validEmail(email) {
  return typeof email === "string" && email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validPassword(password) {
  return (
    typeof password === "string" &&
    password.length >= 8 &&
    password.length <= 128 &&
    Buffer.byteLength(password, "utf8") <= 128
  );
}
