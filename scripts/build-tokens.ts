import * as fs from 'fs';
import * as path from 'path';

interface TokenItem {
  value: string;
  darkValue?: string;
  pxValue?: string;
  type: string;
  description?: string;
}

interface TokenFile {
  meta?: { version?: string; description?: string };
  tokens: Record<string, TokenItem>;
}

const REQUIRED_FILES = [
  'color.json',
  'typography.json',
  'spacing.json',
  'radius-border-shadow.json',
  'motion.json',
  'layout.json',
];

const REQUIRED_TOKENS = [
  'color.primary.900',
  'color.neutral.50',
  'color.neutral.950',
  'font.family.base',
  'font.size.base',
  'space.4',
  'size.target.min',
  'radius.md',
  'border.width.focus',
  'shadow.1',
  'motion.duration.standard',
  'breakpoint.md',
];

export function buildTokens(tokensDir: string, outputFile: string): void {
  const allTokens: Record<string, TokenItem> = {};

  for (const filename of REQUIRED_FILES) {
    const filePath = path.join(tokensDir, filename);
    if (!fs.existsSync(filePath)) {
      throw new Error(`[build-tokens] Missing required token file: ${filename}`);
    }

    const content = fs.readFileSync(filePath, 'utf-8');
    let parsed: TokenFile;
    try {
      parsed = JSON.parse(content);
    } catch (err) {
      throw new Error(`[build-tokens] Malformed JSON in ${filename}: ${(err as Error).message}`);
    }

    if (!parsed.tokens || typeof parsed.tokens !== 'object') {
      throw new Error(`[build-tokens] Invalid tokens structure in ${filename}`);
    }

    for (const [key, item] of Object.entries(parsed.tokens)) {
      if (!item || typeof item.value !== 'string') {
        throw new Error(
          `[build-tokens] Token "${key}" in ${filename} is missing a valid string "value"`
        );
      }
      allTokens[key] = item;
    }
  }

  // Validate required tokens
  for (const reqKey of REQUIRED_TOKENS) {
    if (!allTokens[reqKey]) {
      throw new Error(`[build-tokens] Missing mandatory token: "${reqKey}"`);
    }
  }

  const toVarName = (key: string): string => `--${key.replace(/\./g, '-')}`;

  const rootVars: string[] = [];
  const darkVars: string[] = [];

  // 1. Process all global tokens
  for (const [key, item] of Object.entries(allTokens)) {
    const varName = toVarName(key);
    rootVars.push(`  ${varName}: ${item.value};`);
    if (item.darkValue) {
      darkVars.push(`  ${varName}: ${item.darkValue};`);
    }
  }

  // 2. Semantic token aliases (matching approved token mapping)
  const semanticLightMappings: Record<string, string> = {
    '--color-bg-page': 'var(--color-neutral-50)',
    '--color-bg-surface': 'var(--color-neutral-0)',
    '--color-bg-surface-subtle': 'var(--color-primary-50)',
    '--color-bg-inverse': 'var(--color-primary-900)',
    '--color-text-primary': 'var(--color-neutral-950)',
    '--color-text-secondary': 'var(--color-neutral-600)',
    '--color-text-on-primary': 'var(--color-neutral-0)',
    '--color-text-link': 'var(--color-primary-900)',
    '--color-border-default': 'var(--color-neutral-200)',
    '--color-border-strong': 'var(--color-neutral-400)',
    '--color-action-primary-bg': 'var(--color-primary-900)',
    '--color-action-primary-bg-hover': 'var(--color-primary-700)',
    '--color-action-secondary-border': 'var(--color-primary-900)',
    '--color-status-success-bg': 'var(--color-success-050)',
    '--color-status-success-fg': 'var(--color-success-800)',
    '--color-status-warning-bg': 'var(--color-warning-050)',
    '--color-status-warning-fg': 'var(--color-warning-800)',
    '--color-status-error-bg': 'var(--color-error-050)',
    '--color-status-error-fg': 'var(--color-error-800)',
    '--color-status-info-bg': 'var(--color-info-050)',
    '--color-status-info-fg': 'var(--color-info-800)',
    '--color-status-pending-bg': 'var(--color-pending-050)',
    '--color-status-pending-fg': 'var(--color-pending-800)',
    '--color-focus-ring': 'var(--color-primary-900)',
  };

  const semanticDarkMappings: Record<string, string> = {
    '--color-bg-page': 'var(--color-neutral-50)',
    '--color-bg-surface': 'var(--color-neutral-100)',
    '--color-bg-surface-subtle': 'var(--color-primary-50)',
    '--color-bg-inverse': 'var(--color-neutral-950)',
    '--color-text-primary': 'var(--color-neutral-950)',
    '--color-text-secondary': 'var(--color-neutral-600)',
    '--color-text-on-primary': 'var(--color-neutral-950)',
    '--color-text-link': 'var(--color-primary-700)',
    '--color-border-default': 'var(--color-neutral-200)',
    '--color-border-strong': 'var(--color-neutral-400)',
    '--color-action-primary-bg': 'var(--color-primary-600)',
    '--color-action-primary-bg-hover': 'var(--color-primary-700)',
    '--color-action-secondary-border': 'var(--color-primary-300)',
    '--color-focus-ring': 'var(--color-primary-300)',
  };

  const outputContent = `/* =============================================================================
 * GENERATED DESIGN TOKENS — DO NOT EDIT DIRECTLY
 * Generated from /tokens/*.json by scripts/build-tokens.ts
 * ============================================================================= */

:root {
  /* --- Global Tokens --- */
${rootVars.join('\n')}

  /* --- Semantic Aliases (Light Mode) --- */
${Object.entries(semanticLightMappings)
  .map(([k, v]) => `  ${k}: ${v};`)
  .join('\n')}
}

@media (prefers-reduced-motion: reduce) {
  :root {
    --motion-duration-instant: 0ms;
    --motion-duration-fast: 0ms;
    --motion-duration-standard: 0ms;
    --motion-duration-slow: 0ms;
  }
}

[data-theme="dark"] {
  /* --- Global Overrides (Dark Mode) --- */
${darkVars.join('\n')}

  /* --- Semantic Aliases (Dark Mode) --- */
${Object.entries(semanticDarkMappings)
  .map(([k, v]) => `  ${k}: ${v};`)
  .join('\n')}
}
`;

  const outDir = path.dirname(outputFile);
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  fs.writeFileSync(outputFile, outputContent, 'utf-8');
  console.log(`[build-tokens] Successfully generated ${outputFile}`);
}

// Execute when invoked directly
if (require.main === module || process.argv[1]?.includes('build-tokens')) {
  try {
    const rootDir = process.cwd();
    const tokensDir = path.join(rootDir, 'tokens');
    const outputFile = path.join(rootDir, 'styles', 'tokens.css');
    buildTokens(tokensDir, outputFile);
  } catch (error) {
    console.error((error as Error).message);
    process.exit(1);
  }
}
