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
    <section aria-labelledby="your-support-cases-heading" className="help-support-cases">
      <div className="scaffold-container">
        <div className="help-support-cases__heading">
          <div>
            <p>Signed-in support</p>
            <h2 id="your-support-cases-heading">Your active support cases</h2>
          </div>
          <Link href={`/${locale}/account/support`}>Manage all cases</Link>
        </div>
        <ul>
          {cases.slice(0, 3).map((item) => (
            <li key={item.id}>
              <div>
                <span>{item.referenceNumber}</span>
                <span>{item.status}</span>
              </div>
              <p>{item.subject}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
