import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { emptyData } from "../src/data.js";
import { startServer, temporaryFiles } from "../test-support/server.js";
import { inventory as data, register } from "../test-support/accounts.js";

test("the API persists isolated accounts across restarts and rejects stale changes", async t => {
  const { sqlite, json } = temporaryFiles(t);
  let server = await startServer(sqlite);
  try {
    const first = await register(server, "first@example.com");
    const second = await register(server, "second@example.com");
    const save = () => server.request("data", {
      method: "PUT",
      headers: { cookie: first.cookie, "Content-Type": "application/json",
        "If-Match": JSON.stringify(first.revision) },
      body: JSON.stringify(data),
    });
    assert.equal((await save()).status, 200);
    assert.equal((await save()).status, 409);
    const raw = readFileSync(json, "utf8");
    assert.doesNotMatch(raw, /example\.com|password|test-passphrase|session|token_hash/i);
    const saved = Object.values(JSON.parse(raw).accounts);
    assert.equal(saved.length, 2);
    assert.deepEqual(saved.find(account => account.shop), data);
    await server.stop();
    server = await startServer(sqlite);
    for (const [account, expected] of [[first, data], [second, emptyData()]]) {
      const response = await server.request("session", { headers: { cookie: account.cookie } });
      assert.deepEqual((await response.json()).data, expected);
    }
  } finally {
    await server.stop();
  }
});
