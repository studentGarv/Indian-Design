/**
 * Sensitive field patterns excluded from all client and server draft persistence.
 */
export const SENSITIVE_FIELD_PATTERNS = [
  'password',
  'passwordConfirm',
  'paymentCard',
  'cardNumber',
  'cvv',
  'cvc',
  'identityNumber',
  'aadhaar',
  'pan',
  'ssn',
  'accountNumber',
  'ifsc',
  'otp',
  'pin',
  'secretQuestion',
] as const;

export interface FormDraft {
  formId: string;
  userId?: string;
  data: Record<string, unknown>;
  step: number;
  createdAt: Date;
  updatedAt: Date;
  expiresAt: Date;
}

const LOWERCASE_PATTERNS = SENSITIVE_FIELD_PATTERNS.map((p) => p.toLowerCase());

/**
 * Checks whether a field name matches any sensitive field pattern (case-insensitive substring).
 */
export function isSensitiveField(fieldName: string): boolean {
  const lower = fieldName.toLowerCase();
  return LOWERCASE_PATTERNS.some((pattern) => lower.includes(pattern));
}

/**
 * Strips all sensitive fields from form data before client or server draft persistence.
 * Preserves all non-sensitive fields with their original values.
 */
export function filterForClientPersistence(
  formData: Record<string, unknown>
): Record<string, unknown> {
  const filtered: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(formData)) {
    if (isSensitiveField(key)) {
      continue;
    }

    if (
      value !== null &&
      typeof value === 'object' &&
      !Array.isArray(value) &&
      !(value instanceof Date)
    ) {
      filtered[key] = filterForClientPersistence(value as Record<string, unknown>);
    } else {
      filtered[key] = value;
    }
  }

  return filtered;
}
