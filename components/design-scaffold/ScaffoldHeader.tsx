import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { LanguageSelector } from '@/components/shell/LanguageSelector';
import { localeMetadata, supportedLocales, type SupportedLocale } from '@/lib/i18n/config';

export async function ScaffoldHeader({ locale }: { locale: string }) {
  const [tNav, tCommon, tHome] = await Promise.all([
    getTranslations({ locale, namespace: 'nav' }),
    getTranslations({ locale, namespace: 'common' }),
    getTranslations({ locale, namespace: 'home.metadata' }),
  ]);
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
          aria-label={`${tCommon('siteName')} — ${tNav('home')}`}
        >
          <span className="scaffold-brand__mark" aria-hidden="true">
            इ
          </span>
          <span>
            <strong>{tHome('title')}</strong>
          </span>
        </Link>

        <nav className="scaffold-nav" aria-label={tNav('mainMenu')}>
          <Link href={'/' + locale + '#foundations'}>{tNav('foundations')}</Link>
          <Link href={'/' + locale + '/components'}>{tNav('components')}</Link>
          <Link href={'/' + locale + '/patterns'}>{tNav('patterns')}</Link>
          <Link href={'/' + locale + '#atlas'}>{tNav('designAtlas')}</Link>
          <Link href={'/' + locale + '/tasks'}>{tNav('examples')}</Link>
        </nav>

        <div className="scaffold-header__actions">
          <LanguageSelector
            currentLocale={locale as SupportedLocale}
            locales={locales}
            ariaLabel={tNav('changeLanguage')}
          />
          <Link className="scaffold-studio-link" href={'/' + locale + '#theme-studio'}>
            {tNav('themeStudio')}
          </Link>
        </div>
      </div>
    </header>
  );
}
