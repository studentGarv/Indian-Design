'use client';

import { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { localeMetadata, supportedLocales } from '@/lib/i18n/config';

export function PreferencesClient({ activeLocale }: { activeLocale: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const [selectedLocale, setSelectedLocale] = useState(activeLocale);
  const [securityAlerts, setSecurityAlerts] = useState(true);
  const [transactionalAlerts, setTransactionalAlerts] = useState(true);
  const [informationalAlerts, setInformationalAlerts] = useState(false);
  const [marketingAlerts, setMarketingAlerts] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (selectedLocale !== activeLocale) {
      await fetch('/api/locale', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ locale: selectedLocale }),
      });
      const newPath = pathname.replace(`/${activeLocale}`, `/${selectedLocale}`);
      router.push(newPath);
      return;
    }
    setSavedMsg('Preferences saved.');
  }

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <section
        aria-labelledby="pref-lang-heading"
        className="rounded-lg border border-border-default bg-bg-surface p-6"
      >
        <h2 id="pref-lang-heading" className="text-lg font-semibold text-content-primary">
          Preferred language
        </h2>
        <label htmlFor="pref-locale-select" className="mt-2 block text-sm text-content-secondary">
          Select your display language across all pages
        </label>
        <select
          id="pref-locale-select"
          value={selectedLocale}
          onChange={(e) => setSelectedLocale(e.target.value)}
          className="mt-2 min-h-11 w-full max-w-xs rounded-md border border-border-default bg-bg-surface px-3 py-2 text-sm text-content-primary"
        >
          {supportedLocales.map((loc) => (
            <option key={loc} value={loc}>
              {localeMetadata[loc].nativeName} ({localeMetadata[loc].name})
            </option>
          ))}
        </select>
      </section>

      <section
        aria-labelledby="pref-notif-heading"
        className="rounded-lg border border-border-default bg-bg-surface p-6"
      >
        <h2 id="pref-notif-heading" className="text-lg font-semibold text-content-primary">
          Notification preferences
        </h2>
        <div className="mt-4 space-y-3 text-sm">
          <label className="flex items-start gap-3">
            <input
              type="checkbox"
              checked={securityAlerts}
              onChange={(e) => setSecurityAlerts(e.target.checked)}
              className="mt-0.5 h-5 w-5 rounded border-border-default"
            />
            <span>Security alerts (login and session changes)</span>
          </label>
          <label className="flex items-start gap-3">
            <input
              type="checkbox"
              checked={transactionalAlerts}
              onChange={(e) => setTransactionalAlerts(e.target.checked)}
              className="mt-0.5 h-5 w-5 rounded border-border-default"
            />
            <span>Transactional updates (application status and receipts)</span>
          </label>
          <label className="flex items-start gap-3">
            <input
              type="checkbox"
              checked={informationalAlerts}
              onChange={(e) => setInformationalAlerts(e.target.checked)}
              className="mt-0.5 h-5 w-5 rounded border-border-default"
            />
            <span>Informational announcements (service schedule updates)</span>
          </label>
          <div className="border-t border-border-default pt-3">
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={marketingAlerts}
                onChange={(e) => setMarketingAlerts(e.target.checked)}
                className="mt-0.5 h-5 w-5 rounded border-border-default"
              />
              <span>Marketing communications (separate, optional, never pre-checked)</span>
            </label>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="pref-a11y-heading"
        className="rounded-lg border border-border-default bg-bg-surface p-6"
      >
        <h2 id="pref-a11y-heading" className="text-lg font-semibold text-content-primary">
          Accessibility preferences
        </h2>
        <div className="mt-4 space-y-3 text-sm">
          <label className="flex items-start gap-3">
            <input
              type="checkbox"
              checked={reducedMotion}
              onChange={(e) => setReducedMotion(e.target.checked)}
              className="mt-0.5 h-5 w-5 rounded border-border-default"
            />
            <span>Prefer reduced motion</span>
          </label>
          <label className="flex items-start gap-3">
            <input
              type="checkbox"
              checked={highContrast}
              onChange={(e) => setHighContrast(e.target.checked)}
              className="mt-0.5 h-5 w-5 rounded border-border-default"
            />
            <span>High-contrast focus and borders</span>
          </label>
        </div>
      </section>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          className="inline-flex min-h-11 items-center justify-center rounded-md bg-action-primary px-6 py-2.5 text-sm font-medium text-content-on-primary hover:bg-action-primary-hover"
        >
          Save preferences
        </button>
        {savedMsg ? (
          <p role="status" className="text-sm font-medium text-success-fg">
            {savedMsg}
          </p>
        ) : null}
      </div>
    </form>
  );
}
