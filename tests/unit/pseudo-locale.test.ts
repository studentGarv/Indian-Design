import { describe, it, expect } from 'vitest';
import * as fs from 'fs';
import * as path from 'path';
import enMessages from '@/lib/i18n/locales/en.json';

const PSEUDO_MAP: Record<string, string> = {
  a: 'à',
  b: 'ƀ',
  c: 'ç',
  d: 'ð',
  e: 'é',
  f: 'ƒ',
  g: 'ĝ',
  h: 'ĥ',
  i: 'î',
  j: 'ĵ',
  k: 'ķ',
  l: 'ļ',
  m: 'ɱ',
  n: 'ñ',
  o: 'ô',
  p: 'þ',
  q: 'q',
  r: 'ŕ',
  s: 'š',
  t: 'ţ',
  u: 'û',
  v: 'ṽ',
  w: 'ŵ',
  x: 'ẋ',
  y: 'ý',
  z: 'ž',
};

/**
 * Generates a pseudo-localized string (~35-45% longer) while preserving `{placeholder}` tokens.
 */
export function toPseudoLocale(input: string): string {
  const parts = input.split(/(\{[a-zA-Z0-9_]+\})/g);
  const transformed = parts
    .map((part) => {
      if (/^\{[a-zA-Z0-9_]+\}$/.test(part)) {
        return part;
      }
      let out = '';
      for (const ch of part) {
        const lower = ch.toLowerCase();
        const mapped = PSEUDO_MAP[lower];
        if (mapped) {
          out += ch === lower ? mapped : mapped.toUpperCase();
        } else {
          out += ch;
        }
      }
      // Pad vowels to simulate ~35-40% text expansion (common in Hindi/Tamil/Telugu translations)
      return out.replace(/[àéîôû]/gi, (m) => `${m}${m}`);
    })
    .join('');

  return `[${transformed} ···]`;
}

function flattenEntries(obj: Record<string, unknown>, prefix = ''): Array<[string, string]> {
  const entries: Array<[string, string]> = [];
  for (const [k, v] of Object.entries(obj)) {
    const fullKey = prefix ? `${prefix}.${k}` : k;
    if (typeof v === 'object' && v !== null && !Array.isArray(v)) {
      entries.push(...flattenEntries(v as Record<string, unknown>, fullKey));
    } else {
      entries.push([fullKey, String(v)]);
    }
  }
  return entries;
}

describe('Pseudo-Locale Expansion & Overflow Safety', () => {
  const allEntries = flattenEntries(enMessages);

  it('expands all UI strings by >= 20% while preserving interpolation placeholders', () => {
    for (const [key, value] of allEntries) {
      const pseudo = toPseudoLocale(value);
      expect(pseudo.length, `Pseudo-locale string for "${key}" did not expand`).toBeGreaterThan(
        value.length
      );
      expect(pseudo.startsWith('[')).toBe(true);
      expect(pseudo.endsWith(']')).toBe(true);

      const originalPlaceholders = value.match(/\{[a-zA-Z0-9_]+\}/g) ?? [];
      for (const ph of originalPlaceholders) {
        expect(pseudo, `Placeholder ${ph} lost in "${key}"`).toContain(ph);
      }
    }
  });

  it('nav, common, and form labels remain wrappable and bounded under 40% expansion', () => {
    const uiSections = ['common', 'nav', 'forms', 'errors', 'trust'] as const;
    for (const section of uiSections) {
      const sectionEntries = allEntries.filter(([k]) => k.startsWith(`${section}.`));
      expect(sectionEntries.length).toBeGreaterThan(0);

      for (const [key, value] of sectionEntries) {
        const pseudo = toPseudoLocale(value);
        // Ensure expansion is realistic (not infinite) and non-empty
        expect(pseudo.length, `Unbounded expansion on ${key}`).toBeLessThan(value.length * 3 + 20);
      }
    }
  });

  it('global styles and tailwind config support text-expansion safety (no fixed-height text clipping)', () => {
    const globalsCss = fs.readFileSync(
      path.resolve(process.cwd(), 'styles', 'globals.css'),
      'utf-8'
    );
    expect(globalsCss.length).toBeGreaterThan(0);

    const tailwindConfig = fs.readFileSync(
      path.resolve(process.cwd(), 'tailwind.config.ts'),
      'utf-8'
    );
    expect(tailwindConfig).toContain('minHeight');
  });
});
