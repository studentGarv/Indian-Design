export interface ServiceTask {
  slug: string;
  title: string;
  shortDescription: string;
  category: 'Registration' | 'Verification' | 'Renewals' | 'Certificates';
  frequencyRank: number; // Lower = higher task frequency
  estimatedTime: string;
  feeInr: number;
  feeNotes: string;
  eligibility: string[];
  terms: string[];
  limitations: string[];
  requiredDocuments: string[];
  faqs: Array<{ question: string; answer: string }>;
  relatedSlugs: string[];
}

export const SERVICE_TASKS: ServiceTask[] = [
  {
    slug: 'citizen-service-registration',
    title: 'Citizen Service Registration',
    shortDescription:
      'Register for core digital public services with transparent fees and instant reference number.',
    category: 'Registration',
    frequencyRank: 1,
    estimatedTime: '8 minutes',
    feeInr: 0,
    feeNotes: 'Zero government processing fee for primary registration.',
    eligibility: [
      'Resident of India aged 18 years or older',
      'Valid mobile number or email address for verification',
      'One government-issued photo identity document',
    ],
    terms: [
      'Draft progress is saved automatically (excluding sensitive identity numbers and OTPs).',
      'You will receive a trackable reference number immediately upon submission.',
    ],
    limitations: [
      'Applications with mismatched identity details require manual verification (3–5 working days).',
      'Uploaded files must be PDF, JPG, or PNG under 2 MB each.',
    ],
    requiredDocuments: [
      'Photo identity proof (Passport, Voter ID, or Driving Licence)',
      'Address proof issued within the last 3 months',
    ],
    faqs: [
      {
        question: 'Can I save my application and finish later?',
        answer:
          'Yes. Non-sensitive form fields are saved automatically as a draft so you can resume even if your connection drops.',
      },
      {
        question: 'How long does approval take?',
        answer: 'Most registrations are verified within 24 hours; manual reviews take 3–5 working days.',
      },
    ],
    relatedSlugs: ['verify-certificate', 'renew-permit'],
  },
  {
    slug: 'verify-certificate',
    title: 'Verify Digital Certificate',
    shortDescription:
      'Instantly check authenticity and validity of an issued certificate using its reference number.',
    category: 'Verification',
    frequencyRank: 2,
    estimatedTime: '2 minutes',
    feeInr: 0,
    feeNotes: 'Free public verification service.',
    eligibility: [
      'Any citizen, employer, or institution holding a 12-character certificate reference ID',
    ],
    terms: [
      'Verification queries are logged without storing personal search terms.',
    ],
    limitations: [
      'Certificates issued prior to 2020 may require archival lookup via Help Desk.',
    ],
    requiredDocuments: ['Certificate Reference ID or QR code'],
    faqs: [
      {
        question: 'Do I need to sign in to verify a certificate?',
        answer: 'No. Public certificate verification is available without signing in.',
      },
    ],
    relatedSlugs: ['citizen-service-registration', 'download-duplicate-certificate'],
  },
  {
    slug: 'renew-permit',
    title: 'Renew Annual Service Permit',
    shortDescription:
      'Renew an existing service permit before expiry with clear fee and eligibility details.',
    category: 'Renewals',
    frequencyRank: 3,
    estimatedTime: '6 minutes',
    feeInr: 250,
    feeNotes: 'Standard annual renewal fee ₹250 (inclusive of GST). Late fee ₹50 after 30 days.',
    eligibility: [
      'Existing permit holder within 60 days before or 90 days after expiry',
      'No pending compliance holds on account',
    ],
    terms: [
      'Fee is displayed in full before final payment confirmation.',
      'Receipt is available immediately in Account Activity.',
    ],
    limitations: [
      'Permits expired for more than 90 days require a fresh registration.',
    ],
    requiredDocuments: ['Previous permit number', 'Updated address proof (if changed)'],
    faqs: [
      {
        question: 'Are there any hidden convenience charges?',
        answer: 'No. All applicable fees and taxes are shown upfront before you confirm.',
      },
    ],
    relatedSlugs: ['citizen-service-registration', 'verify-certificate'],
  },
  {
    slug: 'download-duplicate-certificate',
    title: 'Download Duplicate Certificate',
    shortDescription:
      'Retrieve a digitally signed copy of your previously issued certificate.',
    category: 'Certificates',
    frequencyRank: 4,
    estimatedTime: '3 minutes',
    feeInr: 50,
    feeNotes: 'Nominal ₹50 digital archival fee; free for verified below-poverty-line (BPL) cardholders.',
    eligibility: ['Original certificate holder with verified account'],
    terms: ['Digitally signed PDF carries equal legal validity to the original.'],
    limitations: ['Maximum 3 duplicate downloads per 24 hours.'],
    requiredDocuments: ['Registered mobile number or email for OTP confirmation'],
    faqs: [
      {
        question: 'Is the duplicate certificate valid offline?',
        answer: 'Yes, it includes a verifiable QR code and digital signature.',
      },
    ],
    relatedSlugs: ['verify-certificate', 'update-contact-details'],
  },
  {
    slug: 'update-contact-details',
    title: 'Update Address or Mobile Number',
    shortDescription:
      'Keep your registered address, mobile number, and notification preferences up to date.',
    category: 'Registration',
    frequencyRank: 5,
    estimatedTime: '4 minutes',
    feeInr: 0,
    feeNotes: 'No fee for contact or address updates.',
    eligibility: ['Authenticated account holder'],
    terms: ['Mobile number changes require OTP confirmation on the new number.'],
    limitations: ['Address updates take up to 24 hours to reflect on new certificates.'],
    requiredDocuments: ['Recent utility bill or bank statement for address changes'],
    faqs: [
      {
        question: 'Will my existing applications be affected?',
        answer: 'No, existing reference numbers remain unchanged.',
      },
    ],
    relatedSlugs: ['citizen-service-registration', 'renew-permit'],
  },
];

export function getTasksSortedByFrequency(limit?: number): ServiceTask[] {
  const sorted = [...SERVICE_TASKS].sort((a, b) => a.frequencyRank - b.frequencyRank);
  return typeof limit === 'number' ? sorted.slice(0, limit) : sorted;
}

export function getTaskBySlug(slug: string): ServiceTask | undefined {
  return SERVICE_TASKS.find((t) => t.slug === slug);
}
