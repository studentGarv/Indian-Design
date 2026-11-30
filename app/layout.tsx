import type { ReactNode } from 'react';
import '@/styles/globals.css';
import { ThemeProvider } from '@/components/theme-provider';

export default function RootLayout({ children }: { children: ReactNode }) {
  // The FOUC prevention script is now embedded within the ThemeProvider component
  // as it needs to run before hydration but after the HTML is rendered
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
