import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { buildTokens } from '../../scripts/build-tokens';
import colorTokensFile from '../../tokens/color.json';

/**
 * Helper to compute WCAG 2.2 relative luminance and contrast ratio between two hex colors.
 */
function hexToRgb(hex: string): [number, number, number] {
  const cleaned = hex.replace('#', '').trim();
  const num = parseInt(cleaned, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((c) => {
    const sRGB = c / 255;
    return sRGB <= 0.03928 ? sRGB / 12.92 : Math.pow((sRGB + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function getContrastRatio(fgHex: string, bgHex: string): number {
  const l1 = relativeLuminance(fgHex);
  const l2 = relativeLuminance(bgHex);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

describe('Feature: indian-context-website-framework, Property 1 & Property 2: Design Token Properties', () => {
  it('Property 1: Token change propagates through semantic layer', () => {
    const tokensSrcDir = path.resolve(process.cwd(), 'tokens');
    const hexChar = fc.constantFrom(
      '0',
      '1',
      '2',
      '3',
      '4',
      '5',
      '6',
      '7',
      '8',
      '9',
      'A',
      'B',
      'C',
      'D',
      'E',
      'F'
    );
    const hexColorArb = fc
      .tuple(hexChar, hexChar, hexChar, hexChar, hexChar, hexChar)
      .map((chars) => `#${chars.join('')}`);

    fc.assert(
      fc.property(hexColorArb, (randomHex) => {
        const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'tokens-pbt-'));
        try {
          for (const file of fs.readdirSync(tokensSrcDir)) {
            if (file.endsWith('.json')) {
              fs.copyFileSync(path.join(tokensSrcDir, file), path.join(tmpDir, file));
            }
          }

          // Update color.primary.900 in temporary color.json
          const colorPath = path.join(tmpDir, 'color.json');
          const colorData = JSON.parse(fs.readFileSync(colorPath, 'utf-8'));
          colorData.tokens['color.primary.900'].value = randomHex;
          fs.writeFileSync(colorPath, JSON.stringify(colorData, null, 2), 'utf-8');

          const outCssPath = path.join(tmpDir, 'tokens.css');
          buildTokens(tmpDir, outCssPath);

          const generatedCss = fs.readFileSync(outCssPath, 'utf-8');
          expect(generatedCss).toContain(`--color-primary-900: ${randomHex};`);
          expect(generatedCss).toContain('--color-action-primary-bg: var(--color-primary-900);');
          expect(generatedCss).toContain('--color-text-link: var(--color-primary-900);');
          expect(generatedCss).toContain('--color-focus-ring: var(--color-primary-900);');
        } finally {
          fs.rmSync(tmpDir, { recursive: true, force: true });
        }
      }),
      { numRuns: 100 }
    );
  });

  it('Property 2: Semantic color pair WCAG 2.2 AA contrast compliance (>=4.5:1 normal text, >=3:1 UI/large text)', () => {
    const tokens = colorTokensFile.tokens;

    // Light mode semantic pairs
    const lightNormalTextPairs: Array<{ name: string; fg: string; bg: string }> = [
      {
        name: 'text.primary on bg.page (light)',
        fg: tokens['color.neutral.950'].value,
        bg: tokens['color.neutral.50'].value,
      },
      {
        name: 'text.primary on bg.surface (light)',
        fg: tokens['color.neutral.950'].value,
        bg: tokens['color.neutral.0'].value,
      },
      {
        name: 'text.secondary on bg.surface (light)',
        fg: tokens['color.neutral.600'].value,
        bg: tokens['color.neutral.0'].value,
      },
      {
        name: 'text.secondary on bg.page (light)',
        fg: tokens['color.neutral.600'].value,
        bg: tokens['color.neutral.50'].value,
      },
      {
        name: 'text.on-primary on action.primary.bg (light)',
        fg: tokens['color.neutral.0'].value,
        bg: tokens['color.primary.900'].value,
      },
      {
        name: 'text.link on bg.surface (light)',
        fg: tokens['color.primary.900'].value,
        bg: tokens['color.neutral.0'].value,
      },
      {
        name: 'status.success.fg on status.success.bg (light)',
        fg: tokens['color.success.800'].value,
        bg: tokens['color.success.050'].value,
      },
      {
        name: 'status.warning.fg on status.warning.bg (light)',
        fg: tokens['color.warning.800'].value,
        bg: tokens['color.warning.050'].value,
      },
      {
        name: 'status.error.fg on status.error.bg (light)',
        fg: tokens['color.error.800'].value,
        bg: tokens['color.error.050'].value,
      },
      {
        name: 'status.info.fg on status.info.bg (light)',
        fg: tokens['color.info.800'].value,
        bg: tokens['color.info.050'].value,
      },
      {
        name: 'status.pending.fg on status.pending.bg (light)',
        fg: tokens['color.pending.800'].value,
        bg: tokens['color.pending.050'].value,
      },
    ];

    // Dark mode semantic pairs
    const darkNormalTextPairs: Array<{ name: string; fg: string; bg: string }> = [
      {
        name: 'text.primary on bg.page (dark)',
        fg: tokens['color.neutral.950'].darkValue!,
        bg: tokens['color.neutral.50'].darkValue!,
      },
      {
        name: 'text.primary on bg.surface (dark)',
        fg: tokens['color.neutral.950'].darkValue!,
        bg: tokens['color.neutral.100'].darkValue!,
      },
      {
        name: 'text.secondary on bg.surface (dark)',
        fg: tokens['color.neutral.600'].darkValue!,
        bg: tokens['color.neutral.100'].darkValue!,
      },
      {
        name: 'text.link on bg.surface (dark)',
        fg: tokens['color.primary.700'].darkValue!,
        bg: tokens['color.neutral.100'].darkValue!,
      },
      {
        name: 'status.success.fg on status.success.bg (dark)',
        fg: tokens['color.success.800'].darkValue!,
        bg: tokens['color.success.050'].darkValue!,
      },
      {
        name: 'status.warning.fg on status.warning.bg (dark)',
        fg: tokens['color.warning.800'].darkValue!,
        bg: tokens['color.warning.050'].darkValue!,
      },
      {
        name: 'status.error.fg on status.error.bg (dark)',
        fg: tokens['color.error.800'].darkValue!,
        bg: tokens['color.error.050'].darkValue!,
      },
      {
        name: 'status.info.fg on status.info.bg (dark)',
        fg: tokens['color.info.800'].darkValue!,
        bg: tokens['color.info.050'].darkValue!,
      },
      {
        name: 'status.pending.fg on status.pending.bg (dark)',
        fg: tokens['color.pending.800'].darkValue!,
        bg: tokens['color.pending.050'].darkValue!,
      },
    ];

    const allNormalPairs = [...lightNormalTextPairs, ...darkNormalTextPairs];

    fc.assert(
      fc.property(fc.constantFrom(...allNormalPairs), (pair) => {
        const ratio = getContrastRatio(pair.fg, pair.bg);
        expect(
          ratio,
          `${pair.name} (${pair.fg} on ${pair.bg}) ratio=${ratio.toFixed(2)}`
        ).toBeGreaterThanOrEqual(4.5);
      }),
      { numRuns: 100 }
    );

    // UI component / focus ring pairs (>= 3:1)
    const uiPairs: Array<{ name: string; fg: string; bg: string }> = [
      {
        name: 'focus.ring on bg.surface (light)',
        fg: tokens['color.primary.900'].value,
        bg: tokens['color.neutral.0'].value,
      },
      {
        name: 'border.strong on bg.surface (dark)',
        fg: tokens['color.neutral.400'].darkValue!,
        bg: tokens['color.neutral.100'].darkValue!,
      },
    ];

    for (const pair of uiPairs) {
      const ratio = getContrastRatio(pair.fg, pair.bg);
      expect(ratio, `${pair.name} ratio=${ratio.toFixed(2)}`).toBeGreaterThanOrEqual(3.0);
    }
  });
});
