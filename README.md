# EesyForm MCP Server (`eesyform-mcp`)

[![Glama Score](https://glama.ai/mcp/servers/amber1rn14is015/eesyform-mcp/badges/score.svg)](https://glama.ai/mcp/servers/amber1rn14is015/eesyform-mcp)
[![npm version](https://img.shields.io/npm/v/eesyform-mcp)](https://www.npmjs.com/package/eesyform-mcp)
[![MCP Registry](https://img.shields.io/badge/MCP_Registry-io.github.amber1rn14is015%2Feesyform--mcp-blue)](https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.amber1rn14is015/eesyform-mcp)

Official Model Context Protocol (MCP) server for **[EesyForm](https://eesyform.com/mcp-form-builder)** — the conversational form, survey, and visual poll builder with conditional logic, AI insights, custom domains, and live ranked results.

Let AI agents (Claude Desktop, Cursor, Windsurf, VS Code, Antigravity, and custom MCP clients) create conversational forms, wire conditional logic jumps, publish live URLs, read and export responses, and inspect analytics programmatically.

## Quick Start (npx)

1. Sign up free at [eesyform.com](https://eesyform.com) and create a workspace API key under **Settings → API Keys** (`ef_live_...`).
2. Add `eesyform-mcp` to your MCP client configuration:

```json
{
  "mcpServers": {
    "eesyform": {
      "command": "npx",
      "args": ["-y", "eesyform-mcp"],
      "env": {
        "EESYFORM_API_KEY": "ef_live_your_api_key"
      }
    }
  }
}
```

### Hosted HTTP MCP Endpoint

Prefer a remote HTTP MCP connection without running a local process? Point your client directly at:

```json
{
  "mcpServers": {
    "eesyform": {
      "url": "https://eesyform.com/api/mcp",
      "headers": {
        "Authorization": "Bearer ef_live_your_api_key"
      }
    }
  }
}
```

## Available Tools (24)

| Category | Tools |
|---|---|
| **Workspace** | `get_workspace_info` |
| **Forms** | `list_forms`, `get_form`, `create_form`, `update_form`, `publish_form`, `duplicate_form`, `delete_form` |
| **Questions** | `add_question`, `update_question`, `delete_question`, `reorder_questions` |
| **Logic** | `list_logic_rules`, `set_logic_rules` |
| **Responses** | `list_responses`, `get_response`, `delete_response`, `clear_responses`, `export_responses`, `submit_form_response` |
| **Analytics & Testing** | `get_form_analytics`, `generate_test_response` |
| **Templates** | `list_templates`, `create_form_from_template` |

Every tool ships with full MCP annotations (`title`, `readOnlyHint`, `destructiveHint`, `idempotentHint`, `openWorldHint`).

## Configuration

| Variable / Flag | Required | Default | Description |
|---|---|---|---|
| `EESYFORM_API_KEY` / `--api-key` | Yes (for tool calls) | — | Workspace API key (`ef_live_...`) from EesyForm Settings → API Keys |
| `EESYFORM_URL` / `--url` | No | `https://eesyform.com` | Base URL for self-hosted instances |

## Local Development

```bash
npm install
npm run build
npm test
```

## Links

- **Website:** https://eesyform.com
- **MCP Landing Page:** https://eesyform.com/mcp-form-builder
- **Documentation:** https://eesyform.com/docs/mcp
- **Glama:** https://glama.ai/mcp/servers/amber1rn14is015/eesyform-mcp
- **Official MCP Registry:** https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.amber1rn14is015/eesyform-mcp
- **Issues:** https://github.com/amber1rn14is015/eesyform-mcp/issues

## License

MIT © 2026 Amber Anand / EesyForm
