import type { Metadata } from 'next';
import { PrivacyClient } from './PrivacyClient';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Privacy & Data Controls',
    description:
      'Review collected data, manage granular consent, export data, or delete your account.',
  };
}

export default function AccountPrivacyPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-content-primary">Privacy &amp; Data Controls</h1>
        <p className="mt-1 text-sm text-content-secondary">
          Plain-language overview of your data with granular opt-in/opt-out controls.
        </p>
      </header>
      <PrivacyClient />
    </div>
  );
}
