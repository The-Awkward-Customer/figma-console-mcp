/**
 * Tailwind CSS Design Tokens Generator for Figma Variables (Batched)
 *
 * Generates code in separate batches to avoid timeout issues.
 *
 * Usage:
 *   node scripts/tailwind-tokens-batched.js
 *
 * Outputs 5 files:
 *   - tailwind-batch-0-collections.js (4 collections)
 *   - tailwind-batch-1-colors.js (244 colors)
 *   - tailwind-batch-2-spacing.js (35 spacing)
 *   - tailwind-batch-3-typography.js (22 typography)
 *   - tailwind-batch-4-effects.js (24 effects)
 */

const fs = require('fs');
const path = require('path');

// Tailwind CSS v3 Color Palettes - Official hex values
const TAILWIND_COLORS = {
  slate: {
    50: '#f8fafc', 100: '#f1f5f9', 200: '#e2e8f0', 300: '#cbd5e1', 400: '#94a3b8',
    500: '#64748b', 600: '#475569', 700: '#334155', 800: '#1e293b', 900: '#0f172a', 950: '#020617'
  },
  gray: {
    50: '#f9fafb', 100: '#f3f4f6', 200: '#e5e7eb', 300: '#d1d5db', 400: '#9ca3af',
    500: '#6b7280', 600: '#4b5563', 700: '#374151', 800: '#1f2937', 900: '#111827', 950: '#030712'
  },
  zinc: {
    50: '#fafafa', 100: '#f4f4f5', 200: '#e4e4e7', 300: '#d4d4d8', 400: '#a1a1aa',
    500: '#71717a', 600: '#52525b', 700: '#3f3f46', 800: '#27272a', 900: '#18181b', 950: '#09090b'
  },
  neutral: {
    50: '#fafafa', 100: '#f5f5f5', 200: '#e5e5e5', 300: '#d4d4d4', 400: '#a3a3a3',
    500: '#737373', 600: '#525252', 700: '#404040', 800: '#262626', 900: '#171717', 950: '#0a0a0a'
  },
  stone: {
    50: '#fafaf9', 100: '#f5f5f4', 200: '#e7e5e4', 300: '#d6d3d1', 400: '#a8a29e',
    500: '#78716c', 600: '#57534e', 700: '#44403c', 800: '#292524', 900: '#1c1917', 950: '#0c0a09'
  },
  red: {
    50: '#fef2f2', 100: '#fee2e2', 200: '#fecaca', 300: '#fca5a5', 400: '#f87171',
    500: '#ef4444', 600: '#dc2626', 700: '#b91c1c', 800: '#991b1b', 900: '#7f1d1d', 950: '#450a0a'
  },
  orange: {
    50: '#fff7ed', 100: '#ffedd5', 200: '#fed7aa', 300: '#fdba74', 400: '#fb923c',
    500: '#f97316', 600: '#ea580c', 700: '#c2410c', 800: '#9a3412', 900: '#7c2d12', 950: '#431407'
  },
  amber: {
    50: '#fffbeb', 100: '#fef3c7', 200: '#fde68a', 300: '#fcd34d', 400: '#fbbf24',
    500: '#f59e0b', 600: '#d97706', 700: '#b45309', 800: '#92400e', 900: '#78350f', 950: '#451a03'
  },
  yellow: {
    50: '#fefce8', 100: '#fef9c3', 200: '#fef08a', 300: '#fde047', 400: '#facc15',
    500: '#eab308', 600: '#ca8a04', 700: '#a16207', 800: '#854d0e', 900: '#713f12', 950: '#422006'
  },
  lime: {
    50: '#f7fee7', 100: '#ecfccb', 200: '#d9f99d', 300: '#bef264', 400: '#a3e635',
    500: '#84cc16', 600: '#65a30d', 700: '#4d7c0f', 800: '#3f6212', 900: '#365314', 950: '#1a2e05'
  },
  green: {
    50: '#f0fdf4', 100: '#dcfce7', 200: '#bbf7d0', 300: '#86efac', 400: '#4ade80',
    500: '#22c55e', 600: '#16a34a', 700: '#15803d', 800: '#166534', 900: '#14532d', 950: '#052e16'
  },
  emerald: {
    50: '#ecfdf5', 100: '#d1fae5', 200: '#a7f3d0', 300: '#6ee7b7', 400: '#34d399',
    500: '#10b981', 600: '#059669', 700: '#047857', 800: '#065f46', 900: '#064e3b', 950: '#022c22'
  },
  teal: {
    50: '#f0fdfa', 100: '#ccfbf1', 200: '#99f6e4', 300: '#5eead4', 400: '#2dd4bf',
    500: '#14b8a6', 600: '#0d9488', 700: '#0f766e', 800: '#115e59', 900: '#134e4a', 950: '#042f2e'
  },
  cyan: {
    50: '#ecfeff', 100: '#cffafe', 200: '#a5f3fc', 300: '#67e8f9', 400: '#22d3ee',
    500: '#06b6d4', 600: '#0891b2', 700: '#0e7490', 800: '#155e75', 900: '#164e63', 950: '#083344'
  },
  sky: {
    50: '#f0f9ff', 100: '#e0f2fe', 200: '#bae6fd', 300: '#7dd3fc', 400: '#38bdf8',
    500: '#0ea5e9', 600: '#0284c7', 700: '#0369a1', 800: '#075985', 900: '#0c4a6e', 950: '#082f49'
  },
  blue: {
    50: '#eff6ff', 100: '#dbeafe', 200: '#bfdbfe', 300: '#93c5fd', 400: '#60a5fa',
    500: '#3b82f6', 600: '#2563eb', 700: '#1d4ed8', 800: '#1e40af', 900: '#1e3a8a', 950: '#172554'
  },
  indigo: {
    50: '#eef2ff', 100: '#e0e7ff', 200: '#c7d2fe', 300: '#a5b4fc', 400: '#818cf8',
    500: '#6366f1', 600: '#4f46e5', 700: '#4338ca', 800: '#3730a3', 900: '#312e81', 950: '#1e1b4b'
  },
  violet: {
    50: '#f5f3ff', 100: '#ede9fe', 200: '#ddd6fe', 300: '#c4b5fd', 400: '#a78bfa',
    500: '#8b5cf6', 600: '#7c3aed', 700: '#6d28d9', 800: '#5b21b6', 900: '#4c1d95', 950: '#2e1065'
  },
  purple: {
    50: '#faf5ff', 100: '#f3e8ff', 200: '#e9d5ff', 300: '#d8b4fe', 400: '#c084fc',
    500: '#a855f7', 600: '#9333ea', 700: '#7e22ce', 800: '#6b21a8', 900: '#581c87', 950: '#3b0764'
  },
  fuchsia: {
    50: '#fdf4ff', 100: '#fae8ff', 200: '#f5d0fe', 300: '#f0abfc', 400: '#e879f9',
    500: '#d946ef', 600: '#c026d3', 700: '#a21caf', 800: '#86198f', 900: '#701a75', 950: '#4a044e'
  },
  pink: {
    50: '#fdf2f8', 100: '#fce7f3', 200: '#fbcfe8', 300: '#f9a8d4', 400: '#f472b6',
    500: '#ec4899', 600: '#db2777', 700: '#be185d', 800: '#9d174d', 900: '#831843', 950: '#500724'
  },
  rose: {
    50: '#fff1f2', 100: '#ffe4e6', 200: '#fecdd3', 300: '#fda4af', 400: '#fb7185',
    500: '#f43f5e', 600: '#e11d48', 700: '#be123c', 800: '#9f1239', 900: '#881337', 950: '#4c0519'
  },
  black: '#000000',
  white: '#ffffff'
};

const TAILWIND_SPACING = {
  '0': 0, 'px': 1, '0.5': 2, '1': 4, '1.5': 6, '2': 8, '2.5': 10, '3': 12, '3.5': 14,
  '4': 16, '5': 20, '6': 24, '7': 28, '8': 32, '9': 36, '10': 40, '11': 44, '12': 48,
  '14': 56, '16': 64, '20': 80, '24': 96, '28': 112, '32': 128, '36': 144,
  '40': 160, '44': 176, '48': 192, '52': 208, '56': 224, '60': 240, '64': 256,
  '72': 288, '80': 320, '96': 384
};

const TAILWIND_FONT_SIZES = {
  'size/xs': 12, 'size/sm': 14, 'size/base': 16, 'size/lg': 18, 'size/xl': 20,
  'size/2xl': 24, 'size/3xl': 30, 'size/4xl': 36, 'size/5xl': 48,
  'size/6xl': 60, 'size/7xl': 72, 'size/8xl': 96, 'size/9xl': 128
};

const TAILWIND_FONT_WEIGHTS = {
  'weight/thin': 100, 'weight/extralight': 200, 'weight/light': 300,
  'weight/normal': 400, 'weight/medium': 500, 'weight/semibold': 600,
  'weight/bold': 700, 'weight/extrabold': 800, 'weight/black': 900
};

const TAILWIND_BORDER_RADIUS = {
  'radius/none': 0, 'radius/xs': 2, 'radius/sm': 4, 'radius/md': 6,
  'radius/lg': 8, 'radius/xl': 12, 'radius/2xl': 16, 'radius/3xl': 24, 'radius/full': 9999
};

const TAILWIND_OPACITY = {
  'opacity/0': 0, 'opacity/5': 0.05, 'opacity/10': 0.1, 'opacity/20': 0.2,
  'opacity/25': 0.25, 'opacity/30': 0.3, 'opacity/40': 0.4, 'opacity/50': 0.5,
  'opacity/60': 0.6, 'opacity/70': 0.7, 'opacity/75': 0.75, 'opacity/80': 0.8,
  'opacity/90': 0.9, 'opacity/95': 0.95, 'opacity/100': 1
};

function hexToRGB(hex) {
  hex = hex.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16) / 255;
  const g = parseInt(hex.substring(2, 4), 16) / 255;
  const b = parseInt(hex.substring(4, 6), 16) / 255;
  return `{ r: ${r.toFixed(6)}, g: ${g.toFixed(6)}, b: ${b.toFixed(6)} }`;
}

// Batch 0: Create Collections
const batch0 = `// Batch 0: Create 4 Collections with Light/Dark modes
// Use figma_execute with timeout: 10000

// Create collections first
var colorsCollection = figma.variables.createVariableCollection('TW/Colors');
colorsCollection.renameMode(colorsCollection.modes[0].modeId, 'Light');
var colorsDarkModeId = colorsCollection.addMode('Dark');

var spacingCollection = figma.variables.createVariableCollection('TW/Spacing');
spacingCollection.renameMode(spacingCollection.modes[0].modeId, 'Light');
var spacingDarkModeId = spacingCollection.addMode('Dark');

var typographyCollection = figma.variables.createVariableCollection('TW/Typography');
typographyCollection.renameMode(typographyCollection.modes[0].modeId, 'Light');
var typographyDarkModeId = typographyCollection.addMode('Dark');

var effectsCollection = figma.variables.createVariableCollection('TW/Effects');
effectsCollection.renameMode(effectsCollection.modes[0].modeId, 'Light');
var effectsDarkModeId = effectsCollection.addMode('Dark');

return {
  collections: {
    colors: {
      id: colorsCollection.id,
      name: colorsCollection.name,
      lightModeId: colorsCollection.modes[0].modeId,
      darkModeId: colorsDarkModeId
    },
    spacing: {
      id: spacingCollection.id,
      name: spacingCollection.name,
      lightModeId: spacingCollection.modes[0].modeId,
      darkModeId: spacingDarkModeId
    },
    typography: {
      id: typographyCollection.id,
      name: typographyCollection.name,
      lightModeId: typographyCollection.modes[0].modeId,
      darkModeId: typographyDarkModeId
    },
    effects: {
      id: effectsCollection.id,
      name: effectsCollection.name,
      lightModeId: effectsCollection.modes[0].modeId,
      darkModeId: effectsDarkModeId
    }
  }
};
`;

// Generate color batches (split into multiple due to size)
function generateColorBatch(palettes, collectionId, lightModeId, darkModeId) {
  const lines = [];
  for (const palette of palettes) {
    const shades = TAILWIND_COLORS[palette];
    if (typeof shades === 'string') {
      lines.push(`var v = figma.variables.createVariable('${palette}', col, 'COLOR');`);
      lines.push(`v.setValueForMode(lm, ${hexToRGB(shades)});`);
      lines.push(`v.setValueForMode(dm, ${hexToRGB(shades)});`);
    } else {
      for (const [shade, hex] of Object.entries(shades)) {
        lines.push(`var v = figma.variables.createVariable('${palette}/${shade}', col, 'COLOR');`);
        lines.push(`v.setValueForMode(lm, ${hexToRGB(hex)});`);
        lines.push(`v.setValueForMode(dm, ${hexToRGB(hex)});`);
      }
    }
  }

  return `// Color batch for: ${palettes.join(', ')}
// REQUIRES: First run batch 0 to get collection IDs, then pass them here
// Use figma_execute with timeout: 30000

// Get the TW/Colors collection by name
var collections = figma.variables.getLocalVariableCollections().filter(c => c.name === 'TW/Colors');
if (collections.length === 0) throw new Error('TW/Colors collection not found. Run batch 0 first.');
var col = collections[0];
var lm = col.modes[0].modeId;
var dm = col.modes[1].modeId;

// Create ${palettes.length} palette(s)
${lines.join('\n')}

return { created: ${lines.length / 3}, palettes: ${JSON.stringify(palettes)} };
`;
}

// Batch 2: Spacing
function generateSpacingBatch() {
  const lines = [];
  for (const [name, value] of Object.entries(TAILWIND_SPACING)) {
    lines.push(`var v = figma.variables.createVariable('${name}', col, 'FLOAT');`);
    lines.push(`v.setValueForMode(lm, ${value});`);
    lines.push(`v.setValueForMode(dm, ${value});`);
  }

  return `// Batch 2: Spacing Variables (35 total)
// Use figma_execute with timeout: 15000

var collections = figma.variables.getLocalVariableCollections().filter(c => c.name === 'TW/Spacing');
if (collections.length === 0) throw new Error('TW/Spacing collection not found. Run batch 0 first.');
var col = collections[0];
var lm = col.modes[0].modeId;
var dm = col.modes[1].modeId;

${lines.join('\n')}

return { created: ${Object.keys(TAILWIND_SPACING).length}, type: 'spacing' };
`;
}

// Batch 3: Typography
function generateTypographyBatch() {
  const lines = [];
  for (const [name, value] of Object.entries(TAILWIND_FONT_SIZES)) {
    lines.push(`var v = figma.variables.createVariable('${name}', col, 'FLOAT');`);
    lines.push(`v.setValueForMode(lm, ${value});`);
    lines.push(`v.setValueForMode(dm, ${value});`);
  }
  for (const [name, value] of Object.entries(TAILWIND_FONT_WEIGHTS)) {
    lines.push(`var v = figma.variables.createVariable('${name}', col, 'FLOAT');`);
    lines.push(`v.setValueForMode(lm, ${value});`);
    lines.push(`v.setValueForMode(dm, ${value});`);
  }

  return `// Batch 3: Typography Variables (22 total)
// Use figma_execute with timeout: 15000

var collections = figma.variables.getLocalVariableCollections().filter(c => c.name === 'TW/Typography');
if (collections.length === 0) throw new Error('TW/Typography collection not found. Run batch 0 first.');
var col = collections[0];
var lm = col.modes[0].modeId;
var dm = col.modes[1].modeId;

${lines.join('\n')}

return { created: ${Object.keys(TAILWIND_FONT_SIZES).length + Object.keys(TAILWIND_FONT_WEIGHTS).length}, type: 'typography' };
`;
}

// Batch 4: Effects
function generateEffectsBatch() {
  const lines = [];
  for (const [name, value] of Object.entries(TAILWIND_BORDER_RADIUS)) {
    lines.push(`var v = figma.variables.createVariable('${name}', col, 'FLOAT');`);
    lines.push(`v.setValueForMode(lm, ${value});`);
    lines.push(`v.setValueForMode(dm, ${value});`);
  }
  for (const [name, value] of Object.entries(TAILWIND_OPACITY)) {
    lines.push(`var v = figma.variables.createVariable('${name}', col, 'FLOAT');`);
    lines.push(`v.setValueForMode(lm, ${value});`);
    lines.push(`v.setValueForMode(dm, ${value});`);
  }

  return `// Batch 4: Effects Variables (24 total)
// Use figma_execute with timeout: 15000

var collections = figma.variables.getLocalVariableCollections().filter(c => c.name === 'TW/Effects');
if (collections.length === 0) throw new Error('TW/Effects collection not found. Run batch 0 first.');
var col = collections[0];
var lm = col.modes[0].modeId;
var dm = col.modes[1].modeId;

${lines.join('\n')}

return { created: ${Object.keys(TAILWIND_BORDER_RADIUS).length + Object.keys(TAILWIND_OPACITY).length}, type: 'effects' };
`;
}

// Split colors into 4 batches (~55-60 colors each)
const colorPalettes = Object.keys(TAILWIND_COLORS);
const colorBatchSize = Math.ceil(colorPalettes.length / 4);
const colorBatches = [];
for (let i = 0; i < colorPalettes.length; i += colorBatchSize) {
  colorBatches.push(colorPalettes.slice(i, i + colorBatchSize));
}

// Output directory
const outputDir = path.join(__dirname, 'tailwind-batches');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Write batch files
fs.writeFileSync(path.join(outputDir, 'batch-0-collections.js'), batch0);
console.log('Created: batch-0-collections.js');

colorBatches.forEach((batch, i) => {
  const filename = `batch-1-colors-${String.fromCharCode(97 + i)}.js`;
  fs.writeFileSync(path.join(outputDir, filename), generateColorBatch(batch));
  console.log(`Created: ${filename} (${batch.join(', ')})`);
});

fs.writeFileSync(path.join(outputDir, 'batch-2-spacing.js'), generateSpacingBatch());
console.log('Created: batch-2-spacing.js');

fs.writeFileSync(path.join(outputDir, 'batch-3-typography.js'), generateTypographyBatch());
console.log('Created: batch-3-typography.js');

fs.writeFileSync(path.join(outputDir, 'batch-4-effects.js'), generateEffectsBatch());
console.log('Created: batch-4-effects.js');

console.log('\n=== Execution Order ===');
console.log('1. Run batch-0-collections.js first (creates collections)');
console.log('2. Run batch-1-colors-*.js (4 batches, can run in sequence)');
console.log('3. Run batch-2-spacing.js');
console.log('4. Run batch-3-typography.js');
console.log('5. Run batch-4-effects.js');
console.log('\nTotal: 325 variables in 4 collections');
