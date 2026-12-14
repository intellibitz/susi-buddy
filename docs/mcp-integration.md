# MCP `2025-11-25` Integration Guide

Susi Buddy's desktop runtime (`susi-wall` / `susi`) exposes a standard **Model Context Protocol (`2025-11-25`)** stdio server so compatible coding assistants and desktop tools (Claude Desktop, Cursor, VS Code, Zed, Neovim) can query Susi's local memory, goals, and licensed Walls safely.

## Stdio MCP Server Command
```json
{
  "mcpServers": {
    "susi": {
      "command": "susi-wall",
      "args": ["--agent", "mcp"]
    }
  }
}
```
- **Protocol version:** `2025-11-25`
- **Access boundary:** Every MCP tool and resource enforces call-time offline Ed25519 licence verification — unlicensed capabilities are never exposed or executed.
- **No-Code-Gen Guard (`V-110`):** Non-coding personal and domain goals run strictly declaratively (`allow_code_execution: false`).
