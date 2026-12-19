import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import readline from "node:readline";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BIN = path.join(__dirname, "index.js");

test("stdio initialize, ping, and tools/list handshake", async () => {
  const child = spawn(process.execPath, [BIN], {
    stdio: ["pipe", "pipe", "pipe"],
  });

  const rl = readline.createInterface({ input: child.stdout });
  const responses: Array<Record<string, unknown>> = [];

  const done = new Promise<void>((resolve, reject) => {
    const timer = setTimeout(() => {
      child.kill();
      reject(new Error(`Timed out waiting for responses (got ${responses.length})`));
    }, 5000);
    rl.on("line", (line) => {
      responses.push(JSON.parse(line) as Record<string, unknown>);
      if (responses.length === 5) {
        clearTimeout(timer);
        child.kill();
        resolve();
      }
    });
    child.on("error", (err) => {
      clearTimeout(timer);
      reject(err);
    });
  });

  child.stdin.write(
    JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "initialize",
      params: {
        protocolVersion: "2024-11-05",
        capabilities: {},
        clientInfo: { name: "smoke-test", version: "1.0.0" },
      },
    }) + "\n",
  );
  child.stdin.write(
    JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }) + "\n",
  );
  child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: 2, method: "ping" }) + "\n");
  child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: 3, method: "tools/list" }) + "\n");
  child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: 4, method: "resources/list" }) + "\n");
  child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: 5, method: "prompts/list" }) + "\n");

  await done;

  const init = responses[0] as { id: number; result: { serverInfo: { name: string } } };
  assert.equal(init.id, 1);
  assert.equal(init.result.serverInfo.name, "eesyform-mcp");

  const ping = responses[1] as { id: number; result: Record<string, unknown> };
  assert.equal(ping.id, 2);
  assert.deepEqual(ping.result, {});

  const list = responses[2] as {
    id: number;
    result: {
      tools: Array<{
        name: string;
        annotations: {
          title: string;
          readOnlyHint: boolean;
          destructiveHint: boolean;
          idempotentHint: boolean;
          openWorldHint: boolean;
        };
      }>;
    };
  };
  assert.equal(list.id, 3);
  assert.ok(list.result.tools.length === 24, `Expected 24 tools, got ${list.result.tools.length}`);
  for (const tool of list.result.tools) {
    assert.ok(tool.annotations?.title, `${tool.name} missing annotations.title`);
    assert.equal(typeof tool.annotations.readOnlyHint, "boolean");
    assert.equal(typeof tool.annotations.destructiveHint, "boolean");
    assert.equal(typeof tool.annotations.idempotentHint, "boolean");
    assert.equal(typeof tool.annotations.openWorldHint, "boolean");
  }

  const resources = responses[3] as { id: number; result: { resources: unknown[] } };
  assert.equal(resources.id, 4);
  assert.equal(resources.result.resources.length, 3);

  const prompts = responses[4] as { id: number; result: { prompts: unknown[] } };
  assert.equal(prompts.id, 5);
  assert.equal(prompts.result.prompts.length, 2);
});
