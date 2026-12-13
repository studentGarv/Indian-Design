import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Compass } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import {
  ComponentCatalogue,
  FestivalFrame,
  ScaffoldHeader,
  SeasonalNotice,
} from '@/components/design-scaffold';

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: 'componentsPage.metadata' });

  return {
    title: t('title'),
    description: t('description'),
  };
}

export default async function ComponentsPage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  setRequestLocale(locale);
  const t = await getTranslations('componentsPage');

  return (
    <div className="scaffold-page catalogue-page">
      <FestivalFrame />
      <SeasonalNotice />
      <ScaffoldHeader locale={locale} />

      <main id="main-content" className="catalogue-main">
        <header className="scaffold-container catalogue-hero">
          <div className="catalogue-hero__copy">
            <p className="scaffold-eyebrow">{t('hero.eyebrow')}</p>
            <h1>
              {t('hero.title')}
              <br />
              <em>{t('hero.titleAccent')}</em>
            </h1>
            <p className="catalogue-hero__lede">{t('hero.description')}</p>
            <div className="scaffold-actions">
              <Link className="scaffold-button" href={'/' + locale + '#components'}>
                <ArrowLeft aria-hidden="true" size={17} /> {t('hero.back')}
              </Link>
              <Link
                className="scaffold-button scaffold-button--secondary"
                href={'/' + locale + '/patterns'}
              >
                {t('hero.patterns')} <ArrowUpRight aria-hidden="true" size={17} />
              </Link>
            </div>
          </div>

          <figure className="catalogue-ledger" aria-labelledby="catalogue-ledger-caption">
            <div className="catalogue-ledger__scripts">
              <span lang="hi">घटक</span>
              <span lang="bn">উপাদান</span>
              <span lang="ta">கூறுகள்</span>
              <span lang="gu">ઘટકો</span>
            </div>
            <div className="catalogue-summary" aria-label={t('summary.label')}>
              <div>
                <strong>6</strong>
                <span>{t('summary.groups')}</span>
              </div>
              <div>
                <strong>10+</strong>
                <span>{t('summary.primitives')}</span>
              </div>
              <div>
                <strong>10</strong>
                <span>{t('summary.languages')}</span>
              </div>
              <div>
                <strong>1</strong>
                <span>{t('summary.foundation')}</span>
              </div>
            </div>
            <figcaption id="catalogue-ledger-caption">
              {t('summary.caption')}
            </figcaption>
          </figure>
        </header>

        <section className="catalogue-foundation" aria-labelledby="catalogue-foundation-title">
          <div className="scaffold-container catalogue-foundation__inner">
            <div>
              <p className="scaffold-eyebrow">{t('foundation.eyebrow')}</p>
              <h2 id="catalogue-foundation-title">{t('foundation.title')}</h2>
            </div>
            {/* Safari can remove list semantics from grid lists with custom styling. */}
            {/* eslint-disable-next-line jsx-a11y/no-redundant-roles */}
            <ol className="catalogue-foundation__list" role="list">
              <li>
                <span>01</span>
                <strong>{t('foundation.items.behaviour.title')}</strong>
                <p>{t('foundation.items.behaviour.text')}</p>
              </li>
              <li>
                <span>02</span>
                <strong>{t('foundation.items.script.title')}</strong>
                <p>{t('foundation.items.script.text')}</p>
              </li>
              <li>
                <span>03</span>
                <strong>{t('foundation.items.context.title')}</strong>
                <p>{t('foundation.items.context.text')}</p>
              </li>
            </ol>
          </div>
        </section>

        <div className="scaffold-container">
          <ComponentCatalogue />
        </div>
      </main>

      <footer className="scaffold-footer">
        <div className="scaffold-container scaffold-footer__inner">
          <p>{t('footer.description')}</p>
          <span>
            <Compass aria-hidden="true" size={17} /> {t('footer.tagline')}
          </span>
        </div>
      </footer>
    </div>
  );
}
