import { useTranslations } from 'next-intl';

/**
 * Homepage for locale-based routes
 * This is a placeholder until proper page templates are implemented in Stage 8
 *
 * Requirements: 2.2
 */
export default function HomePage() {
  return (
    <main id="main-content" className="min-h-screen p-8">
      <h1 className="text-4xl font-bold">Indian Context Website Framework</h1>
      <p className="mt-4 text-lg">
        Evidence-based Next.js App Router framework for Indian digital contexts
      </p>
    </main>
  );
}
