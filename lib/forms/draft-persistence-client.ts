import { filterForClientPersistence } from './sensitive-fields';

export interface LocalFormDraft {
  formId: string;
  data: Record<string, unknown>;
  step: number;
  updatedAt: string;
}

const getDraftKey = (formId: string): string => `draft-${formId}`;

/**
 * Saves non-sensitive form draft fields to sessionStorage for guest users.
 * Automatically clears when the browser tab/session closes.
 */
export function saveDraftLocal(
  formId: string,
  data: Record<string, unknown>,
  step = 0
): void {
  if (typeof window === 'undefined' || !window.sessionStorage) {
    return;
  }

  const filteredData = filterForClientPersistence(data);
  const payload: LocalFormDraft = {
    formId,
    data: filteredData,
    step,
    updatedAt: new Date().toISOString(),
  };

  window.sessionStorage.setItem(getDraftKey(formId), JSON.stringify(payload));
}

/**
 * Loads a previously saved guest draft from sessionStorage.
 * Re-applies sensitive field filtering on read as defense-in-depth.
 */
export function loadDraftLocal(formId: string): LocalFormDraft | null {
  if (typeof window === 'undefined' || !window.sessionStorage) {
    return null;
  }

  const raw = window.sessionStorage.getItem(getDraftKey(formId));
  if (!raw) {
    return null;
  }

  try {
    const parsed = JSON.parse(raw) as Partial<LocalFormDraft>;
    if (!parsed || typeof parsed !== 'object' || !parsed.data) {
      return null;
    }

    return {
      formId,
      data: filterForClientPersistence(parsed.data),
      step: typeof parsed.step === 'number' ? parsed.step : 0,
      updatedAt:
        typeof parsed.updatedAt === 'string'
          ? parsed.updatedAt
          : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

/**
 * Clears the local draft for a given formId on submission or "Start Fresh".
 */
export function clearDraftLocal(formId: string): void {
  if (typeof window === 'undefined' || !window.sessionStorage) {
    return;
  }

  window.sessionStorage.removeItem(getDraftKey(formId));
}
