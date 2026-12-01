'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { SupportCase } from '@/lib/support/store';

export function HelpSupportCasesClient({ locale }: { locale: string }) {
  const [cases, setCases] = useState<SupportCase[] | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/support-cases')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { cases?: SupportCase[] } | null) => {
        if (active && data?.cases) {
          setCases(data.cases);
        }
      })
      .catch(() => {
        // Unauthenticated or offline — hide authenticated cases silently
      });
    return () => {
      active = false;
    };
  }, []);

  if (!cases || cases.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="your-support-cases-heading"
      className="mt-8 rounded-lg border border-border-strong bg-bg-surface p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="your-support-cases-heading" className="text-xl font-semibold text-content-primary">
          Your active support cases
        </h2>
        <Link
          href={`/${locale}/account/support`}
          className="text-sm font-medium text-link underline"
        >
          Manage all cases
        </Link>
      </div>
      <ul className="mt-4 space-y-3">
        {cases.slice(0, 3).map((item) => (
          <li
            key={item.id}
            className="rounded border border-border-default bg-bg-surface-subtle p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="font-mono font-semibold text-content-primary">
                {item.referenceNumber}
              </span>
              <span className="rounded bg-bg-surface px-2.5 py-0.5 text-xs font-medium uppercase text-content-primary">
                {item.status}
              </span>
            </div>
            <p className="mt-1 font-medium text-content-primary">{item.subject}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
