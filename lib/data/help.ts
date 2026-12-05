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
    articleCount: 2,
  },
  {
    id: 'language-accessibility',
    title: 'Language & Accessibility',
    description: 'Using 10 Indian languages, keyboard navigation, and screen reader support.',
    articleCount: 2,
  },
  {
    id: 'account-security',
    title: 'Account & Security',
    description: 'Signing in, recovering access, managing active sessions, and privacy controls.',
    articleCount: 2,
  },
  {
    id: 'fees-payments',
    title: 'Fees & Receipts',
    description: 'Fee schedules, payment confirmation, and downloading official receipts.',
    articleCount: 2,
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
    id: 'art-start-service',
    slug: 'start-online-service',
    title: 'Starting an online service with confidence',
    category: 'Getting Started',
    summary:
      'A simple route from checking eligibility to saving the reference number after submission.',
    content: [
      'Open the service page and review who can apply, the full government fee, the expected time, and every document you will need before entering any personal details.',
      'Complete one section at a time. Review the information shown on the confirmation step and correct any mistakes before you agree to the declaration.',
      'After submission, save or print the reference number. Use it to track progress, contact support, or return to the same service later.',
    ],
    availableLocales: ['en', 'hi', 'ta', 'te', 'bn'],
    lastUpdated: '2026-11-24',
  },
  {
    id: 'art-accessible-navigation',
    slug: 'accessible-navigation',
    title: 'Using keyboard and screen reader navigation',
    category: 'Language & Accessibility',
    summary:
      'Move through services, forms, and help content without relying on a mouse or touchscreen.',
    content: [
      'Use Tab and Shift+Tab to move through links, fields, and buttons. A visible outline shows which control is currently active.',
      'Headings, landmarks, form labels, and status messages are structured so screen reader users can move directly to the relevant part of each page.',
      'If text is difficult to read, increase browser zoom or operating-system text size. The layout reflows without hiding service information or actions.',
    ],
    availableLocales: ['en', 'hi', 'ta'],
    lastUpdated: '2026-11-22',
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
  {
    id: 'art-protect-account',
    slug: 'protect-account',
    title: 'Protecting your account and active sessions',
    category: 'Account & Security',
    summary:
      'Recognise safe sign-in behaviour, review sessions, and respond if something looks unfamiliar.',
    content: [
      'Use a password that you do not reuse on another service. Never share your password or one-time verification code with a caller, message sender, or support agent.',
      'Review active sessions from Account Security. Sign out any device or location you do not recognise, then change your password immediately.',
      'Official support will identify your case using a reference number. It will not ask for your complete password, OTP, or payment PIN.',
    ],
    availableLocales: ['en', 'hi'],
    lastUpdated: '2026-11-20',
  },
  {
    id: 'art-understand-fees',
    slug: 'understand-service-fees',
    title: 'Understanding service fees before you apply',
    category: 'Fees & Receipts',
    summary:
      'See the complete government fee, additional charges, and refund conditions before payment.',
    content: [
      'Every service page shows the government fee before the application begins. A free service is marked clearly as ₹0 and should not require payment.',
      'Review the fee notes for optional delivery, processing, or facilitation charges. The final confirmation must show the full amount before you pay.',
      'If a payment fails but money leaves your account, keep the transaction reference and wait for the stated reconciliation period before paying again.',
    ],
    availableLocales: ['en', 'hi', 'bn'],
    lastUpdated: '2026-11-21',
  },
  {
    id: 'art-download-receipt',
    slug: 'download-official-receipt',
    title: 'Downloading and checking an official receipt',
    category: 'Fees & Receipts',
    summary:
      'Find your receipt, verify its reference details, and keep an accessible copy for your records.',
    content: [
      'Open the completed application from your account activity or enter the application reference on the tracking page.',
      'Choose Download receipt. Check that the applicant name, service, amount, date, and transaction reference match the payment you made.',
      'Save the PDF in a secure location or print a copy. If any detail is incorrect, open a support case and include the receipt reference without sharing banking credentials.',
    ],
    availableLocales: ['en', 'hi', 'ta', 'bn'],
    lastUpdated: '2026-11-19',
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
