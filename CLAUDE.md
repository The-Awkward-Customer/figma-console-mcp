# CLAUDE.md

This file provides guidance to Claude Code when working with code in this repository.

## Project Overview

Figma Console MCP is a Model Context Protocol server that bridges AI assistants with Figma for design system extraction, plugin debugging, and design creation.

## Quick Reference

| Task | Command |
|------|---------|
| Build | `npm run build` |
| Build local only | `npm run build:local` |
| Dev (local) | `npm run dev:local` |
| Dev (cloudflare) | `npm run dev` |
| Test | `npm test` |
| Type-check | `npx tsc --noEmit` |

## Release Process

Before any release, read `.notes/RELEASING.md` and follow all five phases. Run `scripts/release.sh` for automated version/count updates before manual content edits.

## Known Issues

- **Cloudflare build type error**: `src/index.ts` line ~54 Env type mismatch is pre-existing on main. Does not affect runtime.
- **npm publish**: Use `npm publish --ignore-scripts` if prepublishOnly triggers a build failure.
- **Pre-existing tsc errors**: `src/apps/*/ui/mcp-app.ts` DOM type errors are expected (separate tsconfig files).

## Architecture

- **`src/`** - TypeScript source code
  - `local.ts` - Entry point for local/stdio mode
  - `index.ts` - Entry point for Cloudflare Workers mode
  - `core/` - Core functionality (config, types, browser management)
  - `tools/` - MCP tool implementations (uses `registerXxxTools(server, getFigmaAPI, ...)` pattern)
- **`dist/`** - Compiled JavaScript output
- **`figma-desktop-bridge/`** - Figma plugin for enhanced local features
- **`docs/`** - Documentation
- Schema compatibility: No `z.any()` — Gemini requires strictly typed Zod schemas

## Key Files

- `src/core/config.ts` - Configuration management
- `src/core/types/` - TypeScript type definitions
- `src/core/websocket-server.ts` - WebSocket server for Desktop Bridge
- `src/local.ts` - Local mode server setup

## Environment Variables

| Variable | Description |
|----------|-------------|
| `FIGMA_ACCESS_TOKEN` | Figma Personal Access Token (required) |
| `FIGMA_DEBUG_HOST` | Debug host (default: `localhost`) |
| `FIGMA_DEBUG_PORT` | Debug port (default: `9222`) |

## Setup Guide

For local testing and development setup, see **[docs/LOCAL_SETUP_GUIDE.md](docs/LOCAL_SETUP_GUIDE.md)**.

## Connecting to Figma Desktop (READ THIS FIRST)

There are two connection methods. **Always use the Desktop Bridge first** — the CDP method is broken on modern Figma versions.

### Method 1: Desktop Bridge Plugin (Recommended)

The Desktop Bridge plugin communicates via WebSocket directly to the MCP server. No special Figma launch flags needed.

**Setup (one-time):**
1. In Figma Desktop: **Plugins → Development → Import plugin from manifest...**
2. Select: `figma-desktop-bridge/manifest.json` (in this repo)
3. Run it: **Plugins → Development → Figma Desktop Bridge**
4. Restart Claude Code / MCP client so the server detects the bridge

**If `figma_execute` fails with "Initialization failed: Failed to connect to Figma Desktop at http://localhost:9222"**, this means the Desktop Bridge plugin is not running. Open Figma and run it from Plugins → Development.

### Method 2: Chrome DevTools Protocol (CDP) — KNOWN BROKEN

The `--remote-debugging-port=9222` flag no longer works on Figma Desktop v126+ (tested Feb 2025). Figma's Electron build ignores the flag and does not open the port. Do NOT waste time debugging this — use the Desktop Bridge instead.

The legacy launch command for reference (non-functional on v126+):
```
open -a "Figma" --args --remote-debugging-port=9222
```

## Verify Bridge Connection ("Hello World" Test)

When starting a session, run these steps to confirm the WebSocket bridge is working end-to-end:

1. **Check the WebSocket server** — `figma_get_status` should show `transport.websocket.available: true` and a connected file. The server runs on port 9223.
2. **If not connected** — ask the user to open the Desktop Bridge plugin in Figma (Plugins → Development → Figma Desktop Bridge).
3. **Execute a smoke test** — run `figma_execute` with:
   ```js
   const text = figma.createText();
   await figma.loadFontAsync({ family: 'Inter', style: 'Regular' });
   text.characters = 'Hello World';
   text.fontSize = 48;
   text.name = 'Hello World';
   return { id: text.id, text: text.characters, fontSize: text.fontSize };
   ```
4. **Success** looks like `{ success: true, result: { id: "...", text: "Hello World", fontSize: 48 } }`.

If the user says "hello world", run this test sequence automatically.

## Important Notes

- This is an ES module project (`"type": "module"` in package.json)
- Use ES module imports, not `require()`
- The project builds for both local (Node.js) and Cloudflare Workers environments
- **Do NOT rely on `--remote-debugging-port=9222`** — use the Desktop Bridge plugin instead (see above)
