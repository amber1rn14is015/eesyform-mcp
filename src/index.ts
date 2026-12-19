#!/usr/bin/env node

/**
 * EesyForm Model Context Protocol (MCP) Stdio Server
 *
 * Connects MCP-compatible AI clients (Claude Desktop, Cursor, Windsurf,
 * Antigravity, VS Code, etc.) to EesyForm via stdio.
 *
 * Usage:
 *   EESYFORM_API_KEY=ef_live_... npx -y eesyform-mcp
 * Or:
 *   npx -y eesyform-mcp --api-key ef_live_... --url https://eesyform.com
 */

import readline from "node:readline";
import { MCP_TOOLS } from "./tools.js";
import type { JsonRpcRequest, JsonRpcResponse } from "./types.js";

const SERVER_INFO = {
  name: "eesyform-mcp",
  version: "1.0.0",
};

const args = process.argv.slice(2);
function getArg(flag: string): string | null {
  const idx = args.indexOf(flag);
  if (idx !== -1 && idx + 1 < args.length) return args[idx + 1];
  return null;
}

const API_KEY = getArg("--api-key") || process.env.EESYFORM_API_KEY || "";
const SERVER_URL = (
  getArg("--url") ||
  process.env.EESYFORM_URL ||
  "https://eesyform.com"
).replace(/\/$/, "");

const MCP_ENDPOINT = `${SERVER_URL}/api/mcp`;

function writeResponse(res: JsonRpcResponse): void {
  process.stdout.write(`${JSON.stringify(res)}\n`);
}

async function handleRequest(line: string): Promise<void> {
  const trimmed = line.trim();
  if (!trimmed) return;

  let req: JsonRpcRequest;
  try {
    req = JSON.parse(trimmed) as JsonRpcRequest;
  } catch {
    writeResponse({
      jsonrpc: "2.0",
      id: null,
      error: { code: -32700, message: "Parse error: Invalid JSON." },
    });
    return;
  }

  const id = req.id ?? null;

  // Notifications do not expect a response.
  if (req.method === "notifications/initialized" || req.method === "notifications/cancelled") {
    return;
  }

  if (req.method === "initialize") {
    writeResponse({
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: "2024-11-05",
        capabilities: {
          tools: { listChanged: false },
          resources: { subscribe: false, listChanged: false },
          prompts: { listChanged: false },
        },
        serverInfo: SERVER_INFO,
        instructions:
          "EesyForm MCP Server allows AI agents to create conversational forms, configure conditional logic, publish polls, read and export responses, view analytics, and generate test responses. Set EESYFORM_API_KEY (from EesyForm Settings -> API Keys) to execute tool calls.",
      },
    });
    return;
  }

  if (req.method === "ping") {
    writeResponse({ jsonrpc: "2.0", id, result: {} });
    return;
  }

  if (req.method === "tools/list") {
    writeResponse({
      jsonrpc: "2.0",
      id,
      result: { tools: MCP_TOOLS },
    });
    return;
  }

  if (!API_KEY) {
    writeResponse({
      jsonrpc: "2.0",
      id,
      error: {
        code: -32001,
        message:
          "Missing EESYFORM_API_KEY. Generate a workspace API key at https://eesyform.com/settings/api-keys and pass it via EESYFORM_API_KEY or --api-key.",
      },
    });
    return;
  }

  try {
    const res = await fetch(MCP_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify(req),
    });

    const text = await res.text();
    let parsed: JsonRpcResponse | null = null;
    try {
      parsed = JSON.parse(text) as JsonRpcResponse;
    } catch {
      parsed = null;
    }

    if (!res.ok) {
      writeResponse(
        parsed || {
          jsonrpc: "2.0",
          id,
          error: {
            code: -32603,
            message: `EesyForm HTTP ${res.status}: ${text || res.statusText}`,
          },
        },
      );
      return;
    }

    if (parsed) {
      writeResponse(parsed);
    } else {
      writeResponse({
        jsonrpc: "2.0",
        id,
        error: { code: -32603, message: "Invalid JSON response from EesyForm API." },
      });
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    writeResponse({
      jsonrpc: "2.0",
      id,
      error: {
        code: -32603,
        message: `Failed to connect to EesyForm at ${MCP_ENDPOINT}: ${message}`,
      },
    });
  }
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  terminal: false,
});

rl.on("line", (line) => {
  handleRequest(line).catch((err: unknown) => {
    const message = err instanceof Error ? err.message : String(err);
    process.stderr.write(`[eesyform-mcp] Error: ${message}\n`);
  });
});
