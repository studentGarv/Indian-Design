import type { Metadata } from 'next';
import { PreferencesClient } from './PreferencesClient';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Account Preferences',
    description: 'Manage language, notification channels, and accessibility preferences.',
  };
}

export default function AccountPreferencesPage({
  params,
}: {
  params: { locale: string };
}) {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-content-primary">Preferences</h1>
        <p className="mt-1 text-sm text-content-secondary">
          Configure your display language, notification channels, and accessibility settings.
        </p>
      </header>
      <PreferencesClient activeLocale={params.locale} />
    </div>
  );
}
