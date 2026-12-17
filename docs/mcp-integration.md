# MCP `2025-11-25` Integration Guide

Susi Buddy's desktop CLI (`susi`) exposes a standard **Model Context Protocol (`2025-11-25`)** stdio server so compatible coding assistants and desktop tools (Claude Desktop, Cursor, VS Code, Zed, Neovim) can query Susi's local memory, goals, and licensed Add-ons safely.

## Stdio MCP Server Commands

### Susi Buddy Local MCP (`susi buddy mcp`, Zero-Sign-In)
Connects Claude Desktop, Claude Code, Cursor, Codex, Gemini CLI, VS Code, Windsurf, or Antigravity to Susi Buddy's local declarative recipes (`susi.user-dsl/v1`), personal memory, and installed Apache-2.0 Marketplace plugins:
```json
{
  "mcpServers": {
    "susi-buddy": {
      "command": "susi",
      "args": ["buddy", "mcp"]
    }
  }
}
```
1-line auto-registration for supported AI hosts:
```sh
susi buddy mcp register cursor
# or: susi buddy mcp connect cursor | claude_desktop | claude_code | codex | gemini | vscode | windsurf | antigravity
```

### Licensed Agent MCP (`susi agent mcp`)
```json
{
  "mcpServers": {
    "susi": {
      "command": "susi",
      "args": ["agent", "mcp"]
    }
  }
}
```
- **Protocol version:** `2025-11-25`
- **Access boundary:** Every MCP tool and resource enforces call-time offline Ed25519 licence verification — unlicensed capabilities are never exposed or executed.
- **Runtime No-Code-Gen Guard:** Non-coding personal and domain goals run strictly declaratively (`allow_code_execution: false`).
