import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils/cn';
import { Container, Grid, Stack } from '@/components/content/layout';
import { LanguageSelector } from './LanguageSelector';
import type { FooterLinkGroup, LanguageOption } from './types';

export interface FooterProps {
  /** Current active locale code */
  currentLocale?: string;
  /** Secondary link groups (verification/legal, help/contact, accessibility) */
  links?: FooterLinkGroup[];
  /** Available locales for secondary LanguageSelector */
  locales?: LanguageOption[];
  /** Optional locale change callback */
  onLocaleChange?: (locale: string) => void;
  /** Optional service/operator attribution text */
  operatorName?: string;
  /** Additional className */
  className?: string;
}

function getDefaultFooterLinks(locale: string): FooterLinkGroup[] {
  return [
    {
      group: 'Verification & Legal',
      items: [
        { label: 'Trust & verification', href: `/${locale}/trust` },
        { label: 'Privacy policy', href: `/${locale}/content/privacy` },
        { label: 'Terms of service', href: `/${locale}/content/terms` },
      ],
    },
    {
      group: 'Help & Contact',
      items: [
        { label: 'Help center', href: `/${locale}/help` },
        { label: 'Contact support', href: `/${locale}/help#contact` },
      ],
    },
    {
      group: 'Accessibility',
      items: [
        { label: 'Accessibility statement', href: `/${locale}/content/accessibility` },
      ],
    },
  ];
}

/**
 * Footer — Semantic footer landmark with secondary navigation groups
 * and a secondary LanguageSelector access point.
 */
export function Footer({
  currentLocale = 'en',
  links,
  locales,
  onLocaleChange,
  operatorName = 'Indian Context Website',
  className,
}: FooterProps) {
  const groups = links ?? getDefaultFooterLinks(currentLocale);

  return (
    <footer
      className={cn(
        'w-full bg-bg-surface-subtle border-t border-border-default py-8 mt-auto',
        className
      )}
    >
      <Container size="xl">
        <Stack gap="8">
          <nav aria-label="Footer navigation">
            <Grid cols={1} colsMd={3} gap="6">
              {groups.map((group) => (
                <Stack key={group.group} gap="3">
                  <h2 className="text-sm font-semibold text-content-primary">
                    {group.group}
                  </h2>
                  <ul className="flex flex-col gap-1 list-none m-0 p-0">
                    {group.items.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="inline-flex items-center min-h-target text-sm text-link hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 rounded-sm"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </Stack>
              ))}
            </Grid>
          </nav>

          <div className="pt-6 border-t border-border-default flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-xs text-content-secondary">{operatorName}</p>
            <LanguageSelector
              currentLocale={currentLocale}
              locales={locales}
              onLocaleChange={onLocaleChange}
              ariaLabel="Footer language selector"
            />
          </div>
        </Stack>
      </Container>
    </footer>
  );
}
