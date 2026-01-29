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
| Lint | `npm run lint` (if available) |
| Test | `npm test` (if available) |

## Architecture

- **`src/`** - TypeScript source code
  - `local.ts` - Entry point for local/stdio mode
  - `index.ts` - Entry point for Cloudflare Workers mode
  - `core/` - Core functionality (config, types, browser management)
  - `tools/` - MCP tool implementations
- **`dist/`** - Compiled JavaScript output
- **`figma-desktop-bridge/`** - Figma plugin for enhanced local features
- **`docs/`** - Documentation

## Key Files

- `src/core/config.ts` - Configuration management
- `src/core/types/` - TypeScript type definitions
- `src/local.ts` - Local mode server setup

## Environment Variables

| Variable | Description |
|----------|-------------|
| `FIGMA_ACCESS_TOKEN` | Figma Personal Access Token (required) |
| `FIGMA_DEBUG_HOST` | Debug host (default: `localhost`) |
| `FIGMA_DEBUG_PORT` | Debug port (default: `9222`) |

## Setup Guide

For local testing and development setup, see **[docs/LOCAL_SETUP_GUIDE.md](docs/LOCAL_SETUP_GUIDE.md)**.

## Important Notes

- This is an ES module project (`"type": "module"` in package.json)
- Use ES module imports, not `require()`
- The project builds for both local (Node.js) and Cloudflare Workers environments
- Local mode requires Figma Desktop running with `--remote-debugging-port=9222`
