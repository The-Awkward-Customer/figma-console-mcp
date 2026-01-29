# Local Setup Guide

This guide walks through setting up the figma-console-mcp server locally for testing and development.

## Prerequisites

1. **Node.js 18+** installed
2. **Figma Desktop** installed
3. **Figma Personal Access Token** - Get one from https://www.figma.com/developers/api#access-tokens

## Step 1: Start Figma with Debug Port

Figma must be running with remote debugging enabled. **Quit Figma completely first**, then restart with the debug flag:

### macOS
```bash
open -a "Figma" --args --remote-debugging-port=9222
```

### Windows
```bash
cmd /c "%LOCALAPPDATA%\Figma\Figma.exe" --remote-debugging-port=9222
```

### Verify Debug Port
Open http://localhost:9222 in a browser. You should see JSON with Figma version info.

## Step 2: Build the Project

```bash
cd /path/to/figma-console-mcp
npm install
npm run build
```

## Step 3: Test the Server Manually

Run the server directly to verify it works:

```bash
FIGMA_ACCESS_TOKEN=your_token_here node dist/local.js
```

You should see logs indicating:
- `Starting Figma Console MCP (Local Mode)`
- `Figma Desktop is accessible`
- `MCP server started successfully on stdio transport`
- `Auto-connect successful - console monitoring active`

Press `Ctrl+C` to stop.

## Step 4: Add to Claude Code

Add the MCP server to Claude Code:

```bash
claude mcp add figma-console -t stdio -e FIGMA_ACCESS_TOKEN=your_token_here -- node /absolute/path/to/figma-console-mcp/dist/local.js
```

### Verify Configuration

```bash
claude mcp list
```

Should show: `figma-console: ... - Connected`

### Restart Claude Code

Exit your current Claude Code session and start a new one. The MCP server will auto-connect.

## Step 5: Test the Connection

In Claude Code, the figma-console tools should now be available. Try:
- Asking about Figma status
- Getting console logs
- Taking screenshots

## Troubleshooting

### "Failed to connect" in `claude mcp list`

1. **Check Figma is running with debug port:**
   ```bash
   curl http://localhost:9222/json/version
   ```
   Should return JSON with Browser info.

2. **Test server manually** (Step 3) to see detailed error messages.

3. **Restart Claude Code session** after adding the MCP server.

### "require is not defined in ES module scope"

The project uses ES modules. If you see this error:
- Make sure you've run `npm run build` after any source changes
- Check that imports use ES module syntax, not `require()`

### Figma not accessible

- Ensure Figma Desktop is running (not just the browser version)
- Ensure you started Figma with `--remote-debugging-port=9222`
- Check that port 9222 isn't blocked by firewall

## Configuration Options

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `FIGMA_ACCESS_TOKEN` | (required) | Your Figma Personal Access Token |
| `FIGMA_DEBUG_HOST` | `localhost` | Host where Figma debug port is exposed |
| `FIGMA_DEBUG_PORT` | `9222` | Figma's remote debugging port |

### Config File

You can also create a config file at one of these locations:
- `.figma-console-mcp.json` (project root)
- `~/.config/figma-console-mcp/config.json`
- `~/.figma-console-mcp.json`

Example config:
```json
{
  "local": {
    "debugHost": "localhost",
    "debugPort": 9222
  },
  "console": {
    "bufferSize": 1000,
    "filterLevels": ["log", "info", "warn", "error", "debug"]
  }
}
```

## Development Workflow

For active development, use the TypeScript runner:

```bash
FIGMA_ACCESS_TOKEN=your_token npm run dev:local
```

This runs `tsx src/local.ts` directly without needing to rebuild.
