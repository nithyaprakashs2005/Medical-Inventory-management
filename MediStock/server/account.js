import { database, store } from "./database.js";
import { hashToken } from "./auth/credentials.js";

export function revisionFor(userId, data) {
  return hashToken(userId + ":" + JSON.stringify(data));
}

export function accountResponse(userId, email) {
  const { data } = store.get(userId);
  const hasArchive = !!database.prepare("SELECT 1 FROM sample_archives WHERE user_id = ?").get(userId);
  const revision = revisionFor(userId, data);
  return { authenticated: true, user: { email }, data, hasArchive, revision };
}

export function createAccount(email, salt, passwordHash) {
  database.exec("BEGIN IMMEDIATE");
  try {
    const user = database
      .prepare(
        "INSERT INTO users (email, password_salt, password_hash) VALUES (?, ?, ?) ON CONFLICT(email) DO NOTHING RETURNING id, email",
      )
      .get(email, salt.toString("hex"), passwordHash.toString("hex"));
    if (!user) {
      database.exec("ROLLBACK");
      return null;
    }
    const document = store.read();
    store.add(document, user.id);
    store.write(document);
    database.exec("COMMIT");
    return user;
  } catch (error) {
    database.exec("ROLLBACK");
    throw error;
  }
}
