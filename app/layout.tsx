/**
 * Root layout - redirects to locale-based routes
 * All actual rendering happens in app/[locale]/layout.tsx
 *
 * This file exists only to satisfy Next.js App Router requirements
 * The middleware handles redirecting to the appropriate locale
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
