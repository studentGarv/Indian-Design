import { filterForClientPersistence, type FormDraft } from './sensitive-fields';

const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

/**
 * In-memory draft store keyed by `${userId}:${formId}` for server-side drafts.
 * Sensitive fields are always stripped before insertion.
 */
const draftStore = new Map<string, FormDraft>();

const getCompositeKey = (userId: string, formId: string): string =>
  `${userId}:${formId}`;

export function saveServerDraft(
  userId: string,
  formId: string,
  data: Record<string, unknown>,
  step = 0
): FormDraft {
  const key = getCompositeKey(userId, formId);
  const now = new Date();
  const existing = draftStore.get(key);
  const filteredData = filterForClientPersistence(data);

  const draft: FormDraft = {
    formId,
    userId,
    data: filteredData,
    step,
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
    expiresAt: new Date(now.getTime() + THIRTY_DAYS_MS),
  };

  draftStore.set(key, draft);
  return draft;
}

export function getServerDraft(userId: string, formId: string): FormDraft | null {
  const key = getCompositeKey(userId, formId);
  const draft = draftStore.get(key);
  if (!draft) {
    return null;
  }

  if (draft.expiresAt.getTime() <= Date.now()) {
    draftStore.delete(key);
    return null;
  }

  return draft;
}

export function deleteServerDraft(userId: string, formId: string): boolean {
  return draftStore.delete(getCompositeKey(userId, formId));
}
