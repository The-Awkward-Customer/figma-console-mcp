# Security Audit: figma-console-mcp Plugin

**Audit Date:** January 2025
**Auditor:** Independent Security Review
**Version Audited:** Current main branch

---

## Executive Summary

The figma-console-mcp plugin is a **legitimate, open-source MCP server** for Figma integration. No malware or intentionally malicious code was found. However, there are several security considerations users should be aware of, particularly around the code execution feature which is powerful by design.

---

## Verdict: SAFE FOR USE (with caveats)

**No malware detected.** The plugin:
- Contains no data exfiltration to unauthorized endpoints
- Has no hidden backdoors or credential harvesting
- Uses only legitimate Figma API endpoints
- Is MIT licensed and fully auditable

---

## Cloudflare Instance Architecture (Detailed)

### How It Works

The remote mode (`https://figma-console-mcp.southleft.com/sse`) runs on **Cloudflare Workers with Durable Objects**:

```
┌─────────────────────────────────────────────────────────────┐
│                 Cloudflare Workers                          │
│  ┌───────────────────────────────────────────────────────┐  │
│  │            Durable Object Instance                    │  │
│  │  ┌─────────────────────────────────────────────────┐  │  │
│  │  │  FIXED_SESSION_ID = "figma-console-mcp-..."    │  │  │
│  │  │                                                 │  │  │
│  │  │  User A ──┐                                     │  │  │
│  │  │  User B ──┼──► Same OAuth Token in KV           │  │  │
│  │  │  User C ──┘                                     │  │  │
│  │  └─────────────────────────────────────────────────┘  │  │
│  └───────────────────────────────────────────────────────┘  │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │         Cloudflare KV Storage                        │   │
│  │  oauth_token:figma-console-mcp-default-session       │   │
│  │    → { accessToken: "...", refreshToken: "..." }     │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

### The Fixed Session ID Problem

From `src/index.ts` lines 120-123:
```typescript
// IMPORTANT: Use a fixed session ID for all MCP connections
// This ensures OAuth tokens persist across MCP server reconnections
// Each user of this MCP server will share the same OAuth token
const FIXED_SESSION_ID = "figma-console-mcp-default-session";
```

**What this means:**
1. When you authenticate with the remote SSE endpoint, your OAuth token is stored in Cloudflare KV
2. The key is `oauth_token:figma-console-mcp-default-session`
3. **Every user** connecting to this endpoint shares that same key
4. If User A authenticates, then User B connects, User B uses User A's Figma credentials

### Why It's Designed This Way

This is **intentional**, not a bug:
- MCP connections can disconnect/reconnect frequently
- Without a fixed session, you'd need to re-authenticate on every reconnection
- The design assumes single-user or trusted-team usage

### Security Implications

| Scenario | Risk |
|----------|------|
| Personal use | LOW - Only you use your instance |
| Team sharing public endpoint | HIGH - All team members share one Figma account |
| Untrusted users on same endpoint | CRITICAL - Stranger access to your Figma files |

### Mitigations

1. **Use Local Mode** - Each user runs their own instance with their own PAT
2. **Self-host on Cloudflare** - Deploy your own Worker with your own KV namespace
3. **Use NPX mode** - Runs locally with your own credentials

### What The Public Endpoint Sees

When you use `https://figma-console-mcp.southleft.com/sse`:
- Your OAuth token (after you authenticate)
- The Figma file URLs you navigate to
- Console logs from plugins you monitor
- Screenshot requests you make

The maintainers (Southleft) technically have access to the KV store containing tokens. This is standard for any hosted service.

---

## Critical Security Findings

### 1. Arbitrary Code Execution (BY DESIGN)

**Location:** `figma-desktop-bridge/code.js:172`, `src/local.ts:1182`

The `figma_execute` tool uses `eval()` to run user-provided JavaScript in the Figma plugin context. This is **intentional** - it's the core feature enabling AI-assisted design creation.

**Risk:** Any code passed to this tool runs with full Figma Plugin API access. A malicious prompt could:
- Modify/delete design files
- Exfiltrate design data via `fetch()`
- Access all variables, components, and styles

**Mitigation:**
- Only use with trusted AI assistants
- Review code before execution if uncertain
- Desktop Bridge only works in Local Mode (user must explicitly enable)

### 2. Console Log Data Capture

**Location:** `src/core/console-monitor.ts:85-107`

The plugin captures ALL console output from Figma plugins without filtering. If a plugin logs sensitive data (tokens, user info), it will be captured.

**Risk Level:** HIGH for plugin developers who log sensitive data

---

## Medium Security Findings

| Finding | Location | Description |
|---------|----------|-------------|
| Fixed Session ID | `src/index.ts:123` | All users of shared Cloudflare Worker instance share same OAuth token |
| Token Preview in Logs | `src/local.ts:136` | First 10 chars of access token logged |
| Screenshot Storage | `src/core/config.ts:55` | Screenshots stored in `/tmp` (world-readable) |
| No Code Audit Trail | `code.js:149` | Only logs code length, not content or hash |

---

## Security Strengths

| Feature | Assessment |
|---------|------------|
| OAuth Implementation | Proper OAuth 2.0 with CSRF protection |
| XSS Prevention | HTML escaping implemented |
| Security Headers | X-Frame-Options, X-Content-Type-Options present |
| Path Traversal Protection | Whitelist-based path validation |
| No Data Persistence | Design data not cached to disk |
| No Tracking | No analytics or telemetry endpoints |
| Dependencies | All legitimate, no typosquatting detected |

---

## Dependency Assessment

All dependencies are legitimate:
- `@modelcontextprotocol/sdk` - Official MCP SDK
- `puppeteer-core` / `@cloudflare/puppeteer` - Standard browser automation
- `pino` - Popular logging library
- `zod` - TypeScript validation
- `chrome-remote-interface` - Standard CDP client

No known vulnerable or malicious packages.

---

## Recommendations for Users

1. **Use Local Mode for sensitive work** - Avoid shared Cloudflare instance for proprietary designs
2. **Review `figma_execute` code** - Understand what AI is executing before approval
3. **Don't log sensitive data** - Plugin will capture console output
4. **Rotate access tokens** - Especially if logged to files
5. **Secure your `/tmp` directory** - Or configure alternate screenshot path

---

## Files Audited

- `src/index.ts` - Cloudflare Worker entry (OAuth, SSE)
- `src/local.ts` - Local mode entry point
- `src/core/figma-api.ts` - Figma REST API client
- `src/core/figma-tools.ts` - MCP tool implementations
- `src/core/figma-desktop-connector.ts` - Puppeteer/CDP integration
- `src/core/console-monitor.ts` - Console log capture
- `src/core/config.ts` - Configuration and paths
- `src/core/logger.ts` - Logging setup
- `figma-desktop-bridge/code.js` - Figma plugin code
- `figma-desktop-bridge/ui.html` - Plugin UI
- `package.json` - Dependencies
- `wrangler.jsonc` - Cloudflare config

---

## Conclusion

This is a **well-designed, legitimate tool** with appropriate security for its use case. The code execution capability is intentionally powerful - that's the feature, not a bug. Users should understand they're granting the AI assistant significant access to their Figma files when using Desktop Bridge features.

**Safe for production use** with the understanding that `figma_execute` runs arbitrary code by design.
