import type { SearchQuery, SearchResponse, SearchResult, SearchResultType } from './types';

interface IndexedDocument {
  id: string;
  type: SearchResultType;
  title: string;
  excerpt: string;
  path: string;
  language: string;
  keywords: string[];
  category: string;
  lastUpdated: string;
  scope: 'public' | 'account';
}

const TYPE_LABELS: Record<SearchResultType, string> = {
  task: 'Task',
  help: 'Help article',
  trust: 'Trust and policy',
  content: 'Information',
};

const ROMANIZED_HINDI_MAP: Record<string, string[]> = {
  seva: ['service', 'task', 'apply', 'सेवा'],
  aavedan: ['apply', 'application', 'form', 'आवेदन'],
  sahayata: ['help', 'support', 'contact', 'सहायता'],
  madad: ['help', 'support', 'faq', 'मदद'],
  khata: ['account', 'profile', 'activity', 'खाता'],
  suraksha: ['security', 'privacy', 'trust', '2fa', 'सुरक्षा'],
  shulk: ['fee', 'pricing', 'charges', 'cost', 'शुल्क'],
  praman: ['certificate', 'verification', 'license', 'प्रमाण'],
  shikayat: ['complaint', 'grievance', 'support', 'recourse', 'शिकायत'],
  jankari: ['information', 'guide', 'eligibility', 'जानकारी'],
  bhasha: ['language', 'locale', 'hindi', 'भाषा'],
  pasword: ['password', 'recover', 'reset', 'पासवर्ड'],
};

const GOAL_INTENT_KEYWORDS = [
  'apply',
  'submit',
  'renew',
  'verify',
  'register',
  'pay',
  'download',
  'check',
  'status',
  'update',
  'aavedan',
  'seva',
];

const PUBLIC_CORPUS: IndexedDocument[] = [
  {
    id: 'task-new-registration',
    type: 'task',
    title: 'Apply for Citizen Service Registration',
    excerpt:
      'Complete your online service registration with transparent fee disclosure and instant reference number.',
    path: '/tasks/citizen-service-registration',
    language: 'en',
    keywords: ['apply', 'register', 'service', 'registration', 'aavedan', 'seva', 'form'],
    category: 'Registration',
    lastUpdated: '2026-11-15',
    scope: 'public',
  },
  {
    id: 'task-certificate-verification',
    type: 'task',
    title: 'Verify Digital Certificate Status',
    excerpt:
      'Check the authenticity and current verification status of issued certificates using your reference ID.',
    path: '/tasks/verify-certificate',
    language: 'en',
    keywords: ['verify', 'certificate', 'status', 'praman', 'check', 'license'],
    category: 'Verification',
    lastUpdated: '2026-11-12',
    scope: 'public',
  },
  {
    id: 'task-license-renewal',
    type: 'task',
    title: 'Renew Annual Service Permit',
    excerpt:
      'Step-by-step renewal workflow with upfront eligibility criteria, fee breakdown, and draft saving.',
    path: '/tasks/renew-permit',
    language: 'en',
    keywords: ['renew', 'permit', 'license', 'fee', 'shulk', 'annual'],
    category: 'Renewals',
    lastUpdated: '2026-11-10',
    scope: 'public',
  },
  {
    id: 'task-hindi-seva',
    type: 'task',
    title: 'नागरिक सेवा पंजीकरण आवेदन',
    excerpt: 'स्पष्ट शुल्क विवरण और तुरंत संदर्भ संख्या के साथ ऑनलाइन सेवा पंजीकरण पूरा करें।',
    path: '/tasks/citizen-service-registration',
    language: 'hi',
    keywords: ['सेवा', 'आवेदन', 'पंजीकरण', 'seva', 'aavedan'],
    category: 'Registration',
    lastUpdated: '2026-11-15',
    scope: 'public',
  },
  {
    id: 'help-getting-started',
    type: 'help',
    title: 'How to prepare documents before starting an application',
    excerpt:
      'Checklist of accepted identity proofs, file size limits, and how draft saving works on slow connections.',
    path: '/help/prepare-documents',
    language: 'en',
    keywords: ['help', 'documents', 'checklist', 'upload', 'madad', 'sahayata'],
    category: 'Getting Started',
    lastUpdated: '2026-11-18',
    scope: 'public',
  },
  {
    id: 'help-language-support',
    type: 'help',
    title: 'Switching between 10 Indian languages without losing form progress',
    excerpt:
      'Learn how language selection preserves your current page, search query, and saved form drafts.',
    path: '/help/language-switching',
    language: 'en',
    keywords: ['language', 'bhasha', 'hindi', 'tamil', 'locale', 'help'],
    category: 'Accessibility & Language',
    lastUpdated: '2026-11-14',
    scope: 'public',
  },
  {
    id: 'help-account-recovery',
    type: 'help',
    title: 'Protect your account and recover access safely',
    excerpt: 'Step-by-step guidance for secure recovery, strong passwords, and safer sessions.',
    path: '/help/protect-account',
    language: 'en',
    keywords: ['recover', 'password', 'pasword', 'sign in', 'otp', 'phone'],
    category: 'Account & Security',
    lastUpdated: '2026-11-11',
    scope: 'public',
  },
  {
    id: 'trust-verification',
    type: 'trust',
    title: 'Operator Verification, Privacy & Grievance Redressal',
    excerpt:
      'Verify official affiliation, review plain-language data usage policies, fee schedules, and complaint recourse.',
    path: '/trust',
    language: 'en',
    keywords: [
      'trust',
      'privacy',
      'security',
      'suraksha',
      'complaint',
      'shikayat',
      'fees',
      'shulk',
    ],
    category: 'Trust & Governance',
    lastUpdated: '2026-11-20',
    scope: 'public',
  },
  {
    id: 'content-about-framework',
    type: 'content',
    title: 'About our accessible digital service standards',
    excerpt:
      'How we design for 320px viewports, 2G/3G networks, and WCAG 2.1 AA keyboard and screen-reader access.',
    path: '/about',
    language: 'en',
    keywords: ['about', 'accessibility', 'standards', 'jankari', 'guide'],
    category: 'Guides',
    lastUpdated: '2026-11-05',
    scope: 'public',
  },
  {
    id: 'content-fee-schedule',
    type: 'content',
    title: 'Service Fee Schedule and Eligibility Guide',
    excerpt:
      'Complete breakdown of government-mandated fees, processing timelines, and exemption rules.',
    path: '/fee-schedule',
    language: 'en',
    keywords: ['fee', 'eligibility', 'shulk', 'cost', 'pricing', 'terms'],
    category: 'Policies',
    lastUpdated: '2026-11-08',
    scope: 'public',
  },
];

const ACCOUNT_CORPUS: IndexedDocument[] = [
  {
    id: 'acct-activity-reg-1042',
    type: 'task',
    title: 'Application #REG-2026-1042 — Citizen Service Registration',
    excerpt: 'Personal record: Submitted on 18 Nov 2026. Current status: Under review.',
    path: '/account/activity',
    language: 'en',
    keywords: ['application', 'reg-2026-1042', 'status', 'khata', 'activity'],
    category: 'My Applications',
    lastUpdated: '2026-11-18',
    scope: 'account',
  },
  {
    id: 'acct-support-case-01',
    type: 'help',
    title: 'Support Case #SUP-20261119-4821 — Document upload retry',
    excerpt: 'Personal record: Open support case regarding PDF upload on slow network.',
    path: '/account/support',
    language: 'en',
    keywords: ['support', 'case', 'sup-20261119-4821', 'upload', 'help'],
    category: 'My Support Cases',
    lastUpdated: '2026-11-19',
    scope: 'account',
  },
];

export function detectScript(input: string): string {
  if (/[\u0900-\u097F]/.test(input)) return 'Devanagari';
  if (/[\u0B80-\u0BFF]/.test(input)) return 'Tamil';
  if (/[\u0C00-\u0C7F]/.test(input)) return 'Telugu';
  if (/[\u0980-\u09FF]/.test(input)) return 'Bengali';
  if (/[\u0A80-\u0AFF]/.test(input)) return 'Gujarati';
  if (/[\u0C80-\u0CFF]/.test(input)) return 'Kannada';
  if (/[\u0D00-\u0D7F]/.test(input)) return 'Malayalam';
  if (/[\u0A00-\u0A7F]/.test(input)) return 'Gurmukhi';
  if (/[\u0B00-\u0B7F]/.test(input)) return 'Odia';
  return 'Latin';
}

export function normalizeQueryTokens(rawQuery: string): string[] {
  const cleaned = rawQuery
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ');
  const baseTokens = cleaned.split(/\s+/).filter(Boolean);
  const expanded = new Set<string>(baseTokens);

  for (const token of baseTokens) {
    const mapped = ROMANIZED_HINDI_MAP[token];
    if (mapped) {
      for (const m of mapped) {
        expanded.add(m.toLowerCase());
      }
    }
  }

  return Array.from(expanded);
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;

  const matrix: number[][] = Array.from({ length: a.length + 1 }, () =>
    new Array<number>(b.length + 1).fill(0)
  );

  for (let i = 0; i <= a.length; i++) matrix[i][0] = i;
  for (let j = 0; j <= b.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }
  return matrix[a.length][b.length];
}

function scoreDocument(doc: IndexedDocument, tokens: string[], hasGoalIntent: boolean): number {
  if (tokens.length === 0) return 1;

  const titleLower = doc.title.toLowerCase();
  const excerptLower = doc.excerpt.toLowerCase();
  const keywordsLower = doc.keywords.map((k) => k.toLowerCase());

  let score = 0;

  for (const token of tokens) {
    if (titleLower.includes(token)) score += 10;
    if (excerptLower.includes(token)) score += 4;
    if (keywordsLower.some((kw) => kw === token)) score += 8;
    else if (keywordsLower.some((kw) => kw.includes(token))) score += 5;
    else if (
      token.length >= 4 &&
      keywordsLower.some(
        (kw) => Math.abs(kw.length - token.length) <= 2 && levenshtein(kw, token) <= 2
      )
    ) {
      // Fuzzy match tolerance for typos
      score += 3;
    }
  }

  if (score > 0 && hasGoalIntent && doc.type === 'task') {
    score += 6;
  }

  return score;
}

const TYPE_RANK: Record<SearchResultType, number> = {
  task: 0,
  help: 1,
  trust: 2,
  content: 3,
};

export function executeSearch(params: SearchQuery, isAuthenticated: boolean): SearchResponse {
  const scope = params.scope === 'account' ? 'account' : 'public';
  const locale = params.locale || 'en';
  const page = Math.max(1, params.pagination?.page || 1);
  const pageSize = Math.min(50, Math.max(1, params.pagination?.pageSize || 10));

  // Public and authenticated personal-record scopes are strictly separate
  const corpus = scope === 'account' ? (isAuthenticated ? ACCOUNT_CORPUS : []) : PUBLIC_CORPUS;

  const detectedScript = detectScript(params.query);
  const tokens = normalizeQueryTokens(params.query);
  const hasGoalIntent = tokens.some((t) => GOAL_INTENT_KEYWORDS.includes(t));

  let matched = corpus
    .map((doc) => ({
      doc,
      relevance: scoreDocument(doc, tokens, hasGoalIntent),
    }))
    .filter((item) => item.relevance > 0);

  if (params.filters?.type && params.filters.type.length > 0) {
    const allowedTypes = new Set(params.filters.type);
    matched = matched.filter((item) => allowedTypes.has(item.doc.type));
  }

  if (params.filters?.language && params.filters.language.length > 0) {
    const allowedLangs = new Set(params.filters.language);
    matched = matched.filter((item) => allowedLangs.has(item.doc.language));
  }

  if (params.filters?.dateRange) {
    const { start, end } = params.filters.dateRange;
    matched = matched.filter((item) => {
      const updated = new Date(item.doc.lastUpdated);
      return updated >= start && updated <= end;
    });
  }

  matched.sort((a, b) => {
    if (b.relevance !== a.relevance) return b.relevance - a.relevance;
    return TYPE_RANK[a.doc.type] - TYPE_RANK[b.doc.type];
  });

  const total = matched.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * pageSize;
  const paged = matched.slice(startIdx, startIdx + pageSize);

  const results: SearchResult[] = paged.map(({ doc, relevance }) => ({
    id: doc.id,
    type: doc.type,
    typeLabel: TYPE_LABELS[doc.type],
    title: doc.title,
    excerpt: doc.excerpt,
    url: `/${locale}${doc.path}`,
    language: doc.language,
    relevance,
    metadata: {
      category: doc.category,
      lastUpdated: doc.lastUpdated,
    },
  }));

  const suggestions =
    results.length === 0
      ? ['Apply for Citizen Service Registration', 'Verify Digital Certificate', 'Contact Support']
      : undefined;

  return {
    results,
    total,
    page: safePage,
    pageSize,
    query: params.query,
    normalizedQuery: tokens.join(' '),
    detectedScript,
    suggestions,
  };
}
