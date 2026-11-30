export interface ContentPageData {
  slug: string;
  title: string;
  description: string;
  availableLocales: string[];
  lastUpdated: string;
  sections: Array<{
    heading: string;
    body: string;
    mixedLanguageNote?: { lang: string; text: string };
  }>;
  relatedSlugs: string[];
}

export const CONTENT_PAGES: ContentPageData[] = [
  {
    slug: 'about',
    title: 'About Our Digital Service Standards',
    description:
      'Built for Indian digital contexts: 10 regional languages, 320px mobile-first design, and WCAG 2.1 AA accessibility.',
    availableLocales: ['en', 'hi', 'ta', 'te', 'bn'],
    lastUpdated: '2026-11-05',
    sections: [
      {
        heading: 'Designed for real network and device conditions',
        body: 'Every page renders primary content on the server with minimal JavaScript so users on entry-level Android devices and 2G/3G networks can complete essential tasks reliably.',
        mixedLanguageNote: {
          lang: 'hi',
          text: 'सरल भाषा और स्पष्ट मार्गदर्शन — सभी नागरिकों के लिए सुलभ सेवाएँ।',
        },
      },
      {
        heading: 'Plain-language and decision-time transparency',
        body: 'Eligibility rules, fees, processing timelines, and limitations are always shown before you commit to any application or payment.',
      },
    ],
    relatedSlugs: ['fee-schedule'],
  },
  {
    slug: 'fee-schedule',
    title: 'Service Fee Schedule and Eligibility Guide',
    description:
      'Complete breakdown of public service fees, exemptions, and processing timelines.',
    availableLocales: ['en', 'hi'],
    lastUpdated: '2026-11-08',
    sections: [
      {
        heading: 'Transparent fee structure',
        body: 'Primary citizen service registration and public certificate verification are free (₹0). Annual permit renewals carry a flat ₹250 fee inclusive of GST.',
      },
      {
        heading: 'Fee exemptions and recourse',
        body: 'Eligible BPL cardholders receive fee waivers on duplicate certificate downloads. If you are ever overcharged, file a grievance through Help or Account Support using your reference number.',
      },
    ],
    relatedSlugs: ['about'],
  },
];

export function getContentPageBySlug(slug: string): ContentPageData | undefined {
  return CONTENT_PAGES.find((p) => p.slug === slug);
}
