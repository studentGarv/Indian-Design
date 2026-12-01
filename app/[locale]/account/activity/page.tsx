import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Activity & Records',
    description: 'Full history of your submitted applications, certificates, and receipts.',
  };
}

const ACTIVITY_RECORDS = [
  {
    reference: 'REG-2026-1042',
    service: 'Citizen Service Registration',
    date: '18 Nov 2026',
    fee: '₹0',
    status: 'Under review',
  },
  {
    reference: 'RNW-2026-0992',
    service: 'Annual Service Permit Renewal',
    date: '10 Nov 2026',
    fee: '₹250',
    status: 'Completed',
  },
  {
    reference: 'VER-2026-0411',
    service: 'Digital Certificate Verification',
    date: '02 Nov 2026',
    fee: '₹0',
    status: 'Verified',
  },
];

export default function AccountActivityPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-content-primary">Activity &amp; Records</h1>
        <p className="mt-1 text-sm text-content-secondary">
          Complete history of your submissions, fee payments, and current statuses.
        </p>
      </header>

      <div className="overflow-x-auto rounded-lg border border-border-default bg-bg-surface">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="sr-only">Account activity and application records</caption>
          <thead className="border-b border-border-default bg-bg-surface-subtle text-xs uppercase text-content-secondary">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">
                Reference
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Service
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Date
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Fee
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-default">
            {ACTIVITY_RECORDS.map((row) => (
              <tr key={row.reference}>
                <td className="px-4 py-3 font-mono font-medium text-content-primary">
                  {row.reference}
                </td>
                <td className="px-4 py-3 text-content-primary">{row.service}</td>
                <td className="px-4 py-3 text-content-secondary">{row.date}</td>
                <td className="px-4 py-3 text-content-primary">{row.fee}</td>
                <td className="px-4 py-3 font-medium text-content-primary">{row.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
