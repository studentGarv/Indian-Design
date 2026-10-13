import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { cn } from '@/lib/utils/cn';

describe('Stage 1 Smoke Tests (Vitest + fast-check)', () => {
  it('runs basic unit assertions', () => {
    expect(1 + 1).toBe(2);
    expect(cn('px-4', 'px-2')).toBe('px-2');
  });

  it('runs fast-check property-based tests', () => {
    fc.assert(
      fc.property(fc.string(), (str) => {
        const reversedTwice = str.split('').reverse().reverse().join('');
        expect(reversedTwice).toBe(str);
      }),
      { numRuns: 100 }
    );
  });
});
