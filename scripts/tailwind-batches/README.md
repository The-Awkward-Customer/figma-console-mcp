# Tailwind CSS Design Tokens for Figma

This folder contains pre-generated Figma Plugin API code to create all standard Tailwind CSS v3 design tokens as Figma variables.

## Summary

| Collection | Variables | Content |
|------------|-----------|---------|
| `TW/Colors` | 244 | 22 color palettes (50-950 shades) + black/white |
| `TW/Spacing` | 35 | Spacing scale (0 to 96) |
| `TW/Typography` | 22 | Font sizes (xs-9xl) + font weights |
| `TW/Effects` | 24 | Border radius + opacity values |
| **Total** | **325** | |

Each collection has **Light** and **Dark** modes (values are identical by default - customize Dark mode as needed).

## Usage with figma_execute

Run each batch file in sequence using the `figma_execute` MCP tool:

### Step 1: Create Collections (Required First)

```bash
# Read the batch file content and execute via MCP
figma_execute --code "$(cat batch-0-collections.js)" --timeout 10000
```

This creates 4 collections with Light/Dark modes and returns their IDs.

### Step 2: Create Color Variables

Run each color batch (a, b, c, d) in sequence:

```bash
figma_execute --code "$(cat batch-1-colors-a.js)" --timeout 30000
figma_execute --code "$(cat batch-1-colors-b.js)" --timeout 30000
figma_execute --code "$(cat batch-1-colors-c.js)" --timeout 30000
figma_execute --code "$(cat batch-1-colors-d.js)" --timeout 30000
```

Color batches:
- **a**: slate, gray, zinc, neutral, stone, red (66 colors)
- **b**: orange, amber, yellow, lime, green, emerald (66 colors)
- **c**: teal, cyan, sky, blue, indigo, violet (66 colors)
- **d**: purple, fuchsia, pink, rose, black, white (46 colors)

### Step 3: Create Other Variables

```bash
figma_execute --code "$(cat batch-2-spacing.js)" --timeout 15000
figma_execute --code "$(cat batch-3-typography.js)" --timeout 15000
figma_execute --code "$(cat batch-4-effects.js)" --timeout 15000
```

## File Reference

| File | Content | Variables |
|------|---------|-----------|
| `batch-0-collections.js` | Creates 4 collections with Light/Dark modes | 0 (setup only) |
| `batch-1-colors-a.js` | slate, gray, zinc, neutral, stone, red | 66 |
| `batch-1-colors-b.js` | orange, amber, yellow, lime, green, emerald | 66 |
| `batch-1-colors-c.js` | teal, cyan, sky, blue, indigo, violet | 66 |
| `batch-1-colors-d.js` | purple, fuchsia, pink, rose, black, white | 46 |
| `batch-2-spacing.js` | All spacing values | 35 |
| `batch-3-typography.js` | Font sizes + weights | 22 |
| `batch-4-effects.js` | Border radius + opacity | 24 |

## Prerequisites

1. **Figma Desktop** must be running with `--remote-debugging-port=9222`
2. **Desktop Bridge plugin** must be installed and running
3. **MCP connection** must be active

## Regenerating Batches

If you need to modify the tokens or regenerate the batch files:

```bash
node scripts/tailwind-tokens-batched.cjs
```

This regenerates all files in `scripts/tailwind-batches/`.

## Color Reference

All colors use official Tailwind CSS v3 hex values. Example:

| Color | Shade | Hex |
|-------|-------|-----|
| blue | 500 | #3b82f6 |
| red | 500 | #ef4444 |
| green | 500 | #22c55e |

See [Tailwind CSS Colors](https://tailwindcss.com/docs/customizing-colors) for the full palette.
