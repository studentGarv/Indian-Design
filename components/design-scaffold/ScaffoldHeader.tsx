import Link from 'next/link';
import { LanguageSelector } from '@/components/shell/LanguageSelector';
import { localeMetadata, supportedLocales, type SupportedLocale } from '@/lib/i18n/config';

export function ScaffoldHeader({ locale }: { locale: string }) {
  const locales = supportedLocales.map((code) => ({
    code,
    name: localeMetadata[code].name,
    nativeName: localeMetadata[code].nativeName,
  }));

  return (
    <header className="scaffold-header">
      <div className="scaffold-container scaffold-header__inner">
        <Link
          href={'/' + locale}
          className="scaffold-brand"
          aria-label="Indian Design Scaffold home"
        >
          <span className="scaffold-brand__mark" aria-hidden="true">
            इ
          </span>
          <span>
            <strong>Indian Design</strong>
            <small>Scaffold</small>
          </span>
        </Link>

        <nav className="scaffold-nav" aria-label="Primary">
          <Link href={'/' + locale + '#foundations'}>Foundations</Link>
          <Link href={'/' + locale + '/components'}>Components</Link>
          <Link href={'/' + locale + '/patterns'}>Patterns</Link>
          <Link href={'/' + locale + '#atlas'}>Design Atlas</Link>
          <Link href={'/' + locale + '/tasks'}>Examples</Link>
        </nav>

        <div className="scaffold-header__actions">
          <LanguageSelector
            currentLocale={locale as SupportedLocale}
            locales={locales}
            ariaLabel="Change documentation language"
          />
          <Link className="scaffold-studio-link" href={'/' + locale + '#theme-studio'}>
            Theme Studio
          </Link>
        </div>
      </div>
    </header>
  );
}
