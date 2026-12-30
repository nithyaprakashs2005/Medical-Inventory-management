import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

export function temporaryFiles(t) {
  const directory = mkdtempSync(join(tmpdir(), "medistock-store-"));
  t.after(() => rmSync(directory, { recursive: true, force: true, maxRetries: 3 }));
  return { json: join(directory, "db.json"), sqlite: join(directory, "test.sqlite") };
}

export async function startServer(sqlite) {
  const child = spawn(process.execPath, [fileURLToPath(new URL("../server/index.js", import.meta.url))], {
    env: { ...process.env, MEDISTOCK_DB_PATH: sqlite, HOST: "127.0.0.1", PORT: "0" },
    windowsHide: true,
    stdio: ["ignore", "pipe", "inherit"],
  });
  const closed = once(child, "close");
  const output = await Promise.race([once(child.stdout, "data"), closed]);
  const base = String(output[0]).match(/http:\/\/127\.0\.0\.1:\d+/)?.[0];
  assert.ok(base, "Test API failed to start");
  return {
    request: (path, options) => fetch(base + "/api/" + path, options),
    async stop() {
      child.kill();
      await closed;
    },
  };
}
