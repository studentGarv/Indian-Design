export type SupportCaseStatus = 'open' | 'in-progress' | 'resolved' | 'closed';
export type SupportChannel = 'chat' | 'phone' | 'email';

export interface SupportCaseMessage {
  id: string;
  sender: 'user' | 'agent' | 'bot';
  content: string;
  timestamp: string;
}

export interface SupportCaseContext {
  page: string;
  error?: string;
  userAgent: string;
}

export interface SupportCase {
  id: string;
  userId: string;
  subject: string;
  description: string;
  status: SupportCaseStatus;
  channel: SupportChannel;
  referenceNumber: string;
  createdAt: string;
  updatedAt: string;
  messages: SupportCaseMessage[];
  context?: SupportCaseContext;
}

const casesStore = new Map<string, SupportCase>();

// Seed initial demo cases for user-demo-001
function ensureSeeded() {
  if (casesStore.size > 0) return;

  const seedCases: SupportCase[] = [
    {
      id: 'case-001',
      userId: 'user-demo-001',
      subject: 'Document upload timed out on 3G connection',
      description: 'PDF upload failed at 80% during Citizen Service Registration.',
      status: 'in-progress',
      channel: 'chat',
      referenceNumber: 'SUP-20261119-4821',
      createdAt: '2026-11-19T09:15:00.000Z',
      updatedAt: '2026-11-20T11:30:00.000Z',
      messages: [
        {
          id: 'msg-1',
          sender: 'user',
          content: 'PDF upload failed at 80% during Citizen Service Registration.',
          timestamp: '2026-11-19T09:15:00.000Z',
        },
        {
          id: 'msg-2',
          sender: 'agent',
          content:
            'Your draft was preserved automatically. Please retry using a compressed PDF under 2 MB or reply here for manual verification.',
          timestamp: '2026-11-20T11:30:00.000Z',
        },
      ],
    },
    {
      id: 'case-002',
      userId: 'user-demo-001',
      subject: 'Fee receipt download request',
      description: 'Need a copy of payment receipt for permit renewal #RNW-992.',
      status: 'resolved',
      channel: 'email',
      referenceNumber: 'SUP-20261110-1093',
      createdAt: '2026-11-10T14:20:00.000Z',
      updatedAt: '2026-11-11T10:05:00.000Z',
      messages: [
        {
          id: 'msg-3',
          sender: 'user',
          content: 'Need a copy of payment receipt for permit renewal #RNW-992.',
          timestamp: '2026-11-10T14:20:00.000Z',
        },
        {
          id: 'msg-4',
          sender: 'agent',
          content: 'Receipt has been attached to your Account Activity history.',
          timestamp: '2026-11-11T10:05:00.000Z',
        },
      ],
    },
  ];

  for (const item of seedCases) {
    casesStore.set(item.id, item);
  }
}

export function generateReferenceNumber(): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `SUP-${datePart}-${randomPart}`;
}

export function listSupportCasesForUser(userId: string): SupportCase[] {
  ensureSeeded();
  return Array.from(casesStore.values())
    .filter((c) => c.userId === userId)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export function getSupportCaseById(id: string): SupportCase | undefined {
  ensureSeeded();
  return casesStore.get(id);
}

export function createSupportCase(input: {
  userId: string;
  subject: string;
  description: string;
  channel: SupportChannel;
  context?: SupportCaseContext;
}): SupportCase {
  ensureSeeded();
  const now = new Date().toISOString();
  const id = `case-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  const newCase: SupportCase = {
    id,
    userId: input.userId,
    subject: input.subject,
    description: input.description,
    status: 'open',
    channel: input.channel,
    referenceNumber: generateReferenceNumber(),
    createdAt: now,
    updatedAt: now,
    messages: [
      {
        id: `msg-${Date.now()}`,
        sender: 'user',
        content: input.description,
        timestamp: now,
      },
    ],
    ...(input.context ? { context: input.context } : {}),
  };

  casesStore.set(id, newCase);
  return newCase;
}

export function updateSupportCase(
  id: string,
  userId: string,
  patch: {
    status?: SupportCaseStatus;
    message?: string;
    sender?: 'user' | 'agent' | 'bot';
  }
): SupportCase | null {
  ensureSeeded();
  const existing = casesStore.get(id);
  if (!existing || existing.userId !== userId) {
    return null;
  }

  const now = new Date().toISOString();
  const updated: SupportCase = {
    ...existing,
    status: patch.status ?? existing.status,
    updatedAt: now,
    messages: patch.message
      ? [
          ...existing.messages,
          {
            id: `msg-${Date.now()}`,
            sender: patch.sender ?? 'user',
            content: patch.message,
            timestamp: now,
          },
        ]
      : existing.messages,
  };

  casesStore.set(id, updated);
  return updated;
}
