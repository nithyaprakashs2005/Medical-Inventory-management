import { randomUUID } from "node:crypto";
import { readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";

export function validAccountData(data) {
  return (
    data && typeof data === "object" && !Array.isArray(data) &&
    typeof data.shop === "string" && typeof data.location === "string" &&
    typeof data.owner === "string" &&
    Array.isArray(data.medicines) && data.medicines.length <= 5000 &&
    Array.isArray(data.suppliers) && data.suppliers.length <= 1000 &&
    Array.isArray(data.history) && data.history.length <= 20000
  );
}

export function readDocument(path) {
  const document = JSON.parse(readFileSync(path, "utf8"));
  const accounts = document?.accounts;
  if (!accounts || typeof accounts !== "object" || Array.isArray(accounts) ||
      !Object.values(accounts).every(validAccountData)) {
    throw new Error("Invalid inventory structure in db.json.");
  }
  return document;
}

export function writeDocument(path, document) {
  // Build the complete file beside the current one before replacing it.
  const temp = path + "." + randomUUID() + ".tmp";
  try {
    writeFileSync(temp, JSON.stringify(document, null, 2) + "\n", {
      flag: "wx", mode: 0o600, flush: true,
    });
    renameSync(temp, path);
  } catch (error) {
    rmSync(temp, { force: true });
    throw error;
  }
}
