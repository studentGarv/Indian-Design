import { describe, expect, it } from 'vitest';
import {
  createSupportCase,
  generateReferenceNumber,
  getSupportCaseById,
  listSupportCasesForUser,
  updateSupportCase,
} from '@/lib/support/store';

describe('support case store', () => {
  it('seeds and lists demo cases in most-recently-updated order', () => {
    const cases = listSupportCasesForUser('user-demo-001');

    expect(cases.map((supportCase) => supportCase.id)).toEqual(['case-001', 'case-002']);
    expect(listSupportCasesForUser('unknown-user')).toEqual([]);
    expect(getSupportCaseById('case-001')).toMatchObject({
      status: 'in-progress',
      referenceNumber: 'SUP-20261119-4821',
    });
    expect(getSupportCaseById('missing-case')).toBeUndefined();
  });

  it('creates cases with a reference number, initial message, and optional context', () => {
    const created = createSupportCase({
      userId: 'test-user',
      subject: 'Upload help',
      description: 'The file upload timed out.',
      channel: 'chat',
      context: { page: '/apply', userAgent: 'test-agent', error: 'timeout' },
    });

    expect(created).toMatchObject({
      userId: 'test-user',
      subject: 'Upload help',
      status: 'open',
      channel: 'chat',
      context: { page: '/apply', userAgent: 'test-agent', error: 'timeout' },
      messages: [{ sender: 'user', content: 'The file upload timed out.' }],
    });
    expect(created.referenceNumber).toMatch(/^SUP-\d{8}-\d{4}$/);
    expect(getSupportCaseById(created.id)).toEqual(created);
    expect(generateReferenceNumber()).toMatch(/^SUP-\d{8}-\d{4}$/);

    const withoutContext = createSupportCase({
      userId: 'test-user',
      subject: 'Question',
      description: 'A question.',
      channel: 'email',
    });
    expect(withoutContext).not.toHaveProperty('context');
  });

  it('updates status and messages only for the owning user', () => {
    expect(updateSupportCase('missing-case', 'test-user', {})).toBeNull();
    expect(updateSupportCase('case-001', 'another-user', { status: 'resolved' })).toBeNull();

    const updated = updateSupportCase('case-001', 'user-demo-001', {
      status: 'resolved',
      message: 'The issue is fixed.',
      sender: 'agent',
    });
    expect(updated).toMatchObject({
      status: 'resolved',
      messages: [
        { id: 'msg-1', sender: 'user' },
        { id: 'msg-2', sender: 'agent' },
        { sender: 'agent', content: 'The issue is fixed.' },
      ],
    });

    const statusOnly = updateSupportCase('case-002', 'user-demo-001', {
      status: 'closed',
      message: '',
    });
    expect(statusOnly?.status).toBe('closed');
    expect(statusOnly?.messages).toHaveLength(2);
  });
});
