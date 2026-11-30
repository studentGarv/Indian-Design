import { describe, it, expect } from 'vitest';
import fc from 'fast-check';
import {
  SENSITIVE_FIELD_PATTERNS,
  filterForClientPersistence,
  isSensitiveField,
} from '@/lib/forms/sensitive-fields';
import {
  emailFieldSchema,
  indianPhoneSchema,
  dateFieldSchema,
  textFieldSchema,
} from '@/lib/forms/schemas';

describe('Stage 7 Property-Based Tests', () => {
  it('P6 — Sensitive Field Exclusion: filters all sensitive keys and preserves all non-sensitive keys', () => {
    const sensitiveKeyArb = fc
      .tuple(
        fc.constantFrom(...SENSITIVE_FIELD_PATTERNS),
        fc.stringOf(fc.constantFrom('a', 'b', '1', '_'), { maxLength: 5 })
      )
      .map(([pattern, suffix]) => `${pattern}${suffix}`);

    const safeKeyArb = fc
      .string({ minLength: 1, maxLength: 15 })
      .filter((k) => !isSensitiveField(k) && k !== '__proto__' && k !== 'constructor');

    const valueArb = fc.oneof(fc.string(), fc.integer(), fc.boolean());

    const formDataArb = fc.tuple(
      fc.dictionary(sensitiveKeyArb, valueArb),
      fc.dictionary(safeKeyArb, valueArb)
    );

    fc.assert(
      fc.property(formDataArb, ([sensitiveDict, safeDict]) => {
        const combined: Record<string, unknown> = {
          ...safeDict,
          ...sensitiveDict,
        };
        const result = filterForClientPersistence(combined);

        // (a) Zero sensitive fields in output
        for (const key of Object.keys(result)) {
          expect(isSensitiveField(key)).toBe(false);
        }

        // (b) All non-sensitive fields preserved with original values
        for (const [key, val] of Object.entries(safeDict)) {
          expect(result[key]).toEqual(val);
        }
      }),
      { numRuns: 100 }
    );
  });

  it('P7 — Zod Schema Idempotence: validating any input twice yields identical results', () => {
    const schemas = [
      textFieldSchema('Name', 2, 50),
      emailFieldSchema,
      indianPhoneSchema,
      dateFieldSchema,
    ];

    fc.assert(
      fc.property(fc.string(), (input) => {
        for (const schema of schemas) {
          const first = schema.safeParse(input);
          const second = schema.safeParse(input);

          expect(first.success).toBe(second.success);
          if (first.success && second.success) {
            expect(first.data).toEqual(second.data);
          } else if (!first.success && !second.success) {
            expect(first.error.issues).toEqual(second.error.issues);
          }
        }
      }),
      { numRuns: 100 }
    );
  });
});
