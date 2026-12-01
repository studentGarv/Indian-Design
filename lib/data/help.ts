export interface HelpArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  content: string[];
  availableLocales: string[];
  lastUpdated: string;
}

export interface HelpCategory {
  id: string;
  title: string;
  description: string;
  articleCount: number;
}

export const HELP_CATEGORIES: HelpCategory[] = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    description:
      'Document checklists, eligibility rules, and how to submit your first application.',
    articleCount: 4,
  },
  {
    id: 'language-accessibility',
    title: 'Language & Accessibility',
    description: 'Using 10 Indian languages, keyboard navigation, and screen reader support.',
    articleCount: 3,
  },
  {
    id: 'account-security',
    title: 'Account & Security',
    description: 'Signing in, recovering access, managing active sessions, and privacy controls.',
    articleCount: 5,
  },
  {
    id: 'fees-payments',
    title: 'Fees & Receipts',
    description: 'Fee schedules, payment confirmation, and downloading official receipts.',
    articleCount: 3,
  },
];

export const HELP_ARTICLES: HelpArticle[] = [
  {
    id: 'art-prepare-documents',
    slug: 'prepare-documents',
    title: 'How to prepare documents before starting an application',
    category: 'Getting Started',
    summary:
      'Accepted file formats, size limits for slow networks, and what to check before uploading.',
    content: [
      'Before beginning a task, keep clear scans or photos of your identity and address documents ready in PDF, JPG, or PNG format.',
      'Each file must be under 2 MB so uploads complete reliably even on 2G or 3G mobile connections.',
      'Your non-sensitive form inputs are saved automatically as a draft. Sensitive fields like OTPs, passwords, and identity numbers are never stored in browser storage.',
    ],
    availableLocales: ['en', 'hi', 'ta', 'te', 'bn'],
    lastUpdated: '2026-11-18',
  },
  {
    id: 'art-language-switching',
    slug: 'language-switching',
    title: 'Switching between 10 Indian languages without losing progress',
    category: 'Language & Accessibility',
    summary:
      'Change your display language at any time while preserving your current route, search query, and form draft.',
    content: [
      'Use the Language Selector in the top header to switch between English, Hindi, Tamil, Telugu, Bengali, Gujarati, Kannada, Malayalam, Punjabi, and Odia.',
      'Your language preference is saved in a secure HTTP-only cookie so future visits open in your preferred language automatically.',
      'If a specific article is not yet translated into your selected language, a clear notice is displayed with a link to available translations.',
    ],
    availableLocales: ['en', 'hi', 'ta', 'te', 'bn', 'gu', 'kn', 'ml', 'pa', 'or'],
    lastUpdated: '2026-11-14',
  },
  {
    id: 'art-recover-account',
    slug: 'recover-account-access',
    title: 'Recovering account access via email or mobile number',
    category: 'Account & Security',
    summary: 'Steps to verify your identity and regain access safely if you forget your password.',
    content: [
      'Go to the Sign In page and select "Recover access". You can verify your identity using either your registered email address or mobile number.',
      'After completing verification, set a new password of at least 8 characters including a number and a special character.',
      'You will be returned directly to the page you originally wanted to visit.',
    ],
    availableLocales: ['en', 'hi'],
    lastUpdated: '2026-11-11',
  },
];

export const HELP_FAQS = [
  {
    question: 'Do I need an account to browse services or search help?',
    answer:
      'No. All public service guides, fee disclosures, trust information, and help articles are accessible without signing in.',
  },
  {
    question: 'What happens if my internet disconnects while filling a form?',
    answer:
      'Non-sensitive form answers are saved locally as a draft and restored when you return. Sensitive fields (passwords, OTPs, identity numbers) are excluded for your security.',
  },
  {
    question: 'How do I get a reference number for a support issue?',
    answer:
      'A trackable reference number (for example SUP-20261119-4821) is generated immediately at your first point of contact, not only on escalation.',
  },
];

export function getHelpArticleBySlug(slug: string): HelpArticle | undefined {
  return HELP_ARTICLES.find((a) => a.slug === slug);
}
