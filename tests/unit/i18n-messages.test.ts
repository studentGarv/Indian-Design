import { describe, expect, it } from 'vitest';
import en from '@/lib/i18n/locales/en.json';
import hi from '@/lib/i18n/locales/hi.json';
import ta from '@/lib/i18n/locales/ta.json';
import te from '@/lib/i18n/locales/te.json';
import bn from '@/lib/i18n/locales/bn.json';
import gu from '@/lib/i18n/locales/gu.json';
import kn from '@/lib/i18n/locales/kn.json';
import ml from '@/lib/i18n/locales/ml.json';
import pa from '@/lib/i18n/locales/pa.json';
import or from '@/lib/i18n/locales/or.json';

const messages = { en, hi, ta, te, bn, gu, kn, ml, pa, or } as const;
const placeholderPattern =
  /^(hindi|tamil|telugu|bengali|gujarati|kannada|malayalam|punjabi|odia)\./;

function leafKeys(value: unknown, prefix = ''): string[] {
  if (typeof value !== 'object' || value === null) return [prefix];

  return Object.entries(value).flatMap(([key, child]) =>
    leafKeys(child, prefix ? `${prefix}.${key}` : key)
  );
}

function leafValues(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (typeof value !== 'object' || value === null) return [];
  return Object.values(value).flatMap(leafValues);
}

describe('locale messages', () => {
  const englishKeys = leafKeys(en).sort();

  it.each(Object.entries(messages))('%s has the complete English message shape', (_locale, value) => {
    expect(leafKeys(value).sort()).toEqual(englishKeys);
  });

  it.each(Object.entries(messages))('%s contains no generated placeholder values', (_locale, value) => {
    expect(leafValues(value).filter((message) => placeholderPattern.test(message))).toEqual([]);
  });
});
