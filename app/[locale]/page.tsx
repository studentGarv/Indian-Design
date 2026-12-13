import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Blocks, BookOpen, Braces, Compass, Languages, Layers3 } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import {
  FestivalFrame,
  ScaffoldHeader,
  SeasonalNotice,
  ThemeStudio,
} from '@/components/design-scaffold';

const foundations = [
  {
    number: '01',
    key: 'language',
  },
  {
    number: '02',
    key: 'context',
  },
  {
    number: '03',
    key: 'accessible',
  },
] as const;

const eras = [
  {
    key: 'inscription',
  },
  {
    key: 'manuscripts',
  },
  {
    key: 'print',
  },
  {
    key: 'today',
  },
] as const;

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: 'home.metadata' });

  return {
    title: {
      absolute: t('title'),
    },
    description: t('description'),
  };
}

export default async function HomePage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  setRequestLocale(locale);
  const t = await getTranslations('home');

  return (
    <div className="scaffold-page">
      <FestivalFrame />
      <SeasonalNotice />
      <ScaffoldHeader locale={locale} />

      <main id="main-content">
        <section className="scaffold-container scaffold-hero" aria-labelledby="scaffold-title">
          <div>
            <p className="scaffold-eyebrow">{t('hero.eyebrow')}</p>
            <h1 id="scaffold-title">
              {t('hero.title')} <em>{t('hero.titleEmphasis')}</em>
            </h1>
            <p className="scaffold-hero__lede">{t('hero.description')}</p>
            <div className="scaffold-actions">
              <a className="scaffold-button scaffold-button--primary" href="#foundations">
                {t('hero.explore')} <ArrowRight aria-hidden="true" size={17} />
              </a>
              <a className="scaffold-button" href="#theme-studio">
                {t('hero.tryStudio')}
              </a>
            </div>
          </div>

          <div className="scaffold-specimen" aria-label={t('hero.specimenLabel')}>
            <div className="scaffold-specimen__card">
              <div className="scaffold-specimen__scripts" aria-hidden="true">
                <span>भारत</span>
                <span>ভারত</span>
                <span>இந்தியா</span>
              </div>
              <div className="scaffold-specimen__meta">
                <div>
                  <strong>10</strong>
                  <small>{t('hero.starterLocales')}</small>
                </div>
                <div>
                  <strong>3</strong>
                  <small>{t('hero.expressionLevels')}</small>
                </div>
                <div>
                  <strong>4</strong>
                  <small>{t('hero.festivalLayers')}</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="foundations" className="scaffold-section">
          <div className="scaffold-container">
            <div className="scaffold-section__head">
              <div>
                <p className="scaffold-eyebrow">{t('foundations.eyebrow')}</p>
                <h2>{t('foundations.title')}</h2>
              </div>
              <p>{t('foundations.description')}</p>
            </div>
            <div className="scaffold-card-grid">
              {foundations.map((foundation) => (
                <article className="scaffold-card" key={foundation.number}>
                  <span className="scaffold-card__number">{foundation.number}</span>
                  <h3>{t(`foundations.items.${foundation.key}.title`)}</h3>
                  <p>{t(`foundations.items.${foundation.key}.text`)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="components" className="scaffold-section scaffold-section--ink">
          <div className="scaffold-container">
            <div className="scaffold-section__head">
              <div>
                <p className="scaffold-eyebrow">{t('components.eyebrow')}</p>
                <h2>{t('components.title')}</h2>
              </div>
              <p>{t('components.description')}</p>
            </div>

            <div className="scaffold-component-stage">
              <div className="scaffold-component-sample">
                <div className="scaffold-demo-alert" role="status">
                  <strong>{t('components.demo.saved')}</strong>
                  <span>{t('components.demo.savedDescription')}</span>
                </div>
                <div className="scaffold-demo-buttons" aria-label={t('components.demo.buttonLabel')}>
                  <button type="button">{t('components.demo.primary')}</button>
                  <button type="button">{t('components.demo.secondary')}</button>
                  <button type="button">{t('components.demo.text')}</button>
                </div>
              </div>
              <div className="scaffold-token-panel">
                <h3>{t('components.colourRoles')}</h3>
                <div className="scaffold-swatches">
                  <span className="scaffold-swatch">
                    <i style={{ '--swatch': 'var(--scaffold-saffron)' } as React.CSSProperties} />
                    {t('components.swatches.warm')}
                    <code>saffron</code>
                  </span>
                  <span className="scaffold-swatch">
                    <i style={{ '--swatch': 'var(--scaffold-indigo)' } as React.CSSProperties} />
                    {t('components.swatches.information')}
                    <code>indigo</code>
                  </span>
                  <span className="scaffold-swatch">
                    <i style={{ '--swatch': 'var(--scaffold-green)' } as React.CSSProperties} />
                    {t('components.swatches.success')}
                    <code>green</code>
                  </span>
                  <span className="scaffold-swatch">
                    <i style={{ '--swatch': 'var(--scaffold-gold)' } as React.CSSProperties} />
                    {t('components.swatches.attention')}
                    <code>gold</code>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="atlas" className="scaffold-section">
          <div className="scaffold-container scaffold-atlas">
            <div className="scaffold-atlas__aside">
              <p className="scaffold-eyebrow">{t('atlas.eyebrow')}</p>
              <h2>{t('atlas.title')}</h2>
              <p>{t('atlas.description')}</p>
            </div>
            <div className="scaffold-atlas__timeline">
              {eras.map((era) => (
                <article className="scaffold-era" key={era.key}>
                  <time>{t(`atlas.eras.${era.key}.time`)}</time>
                  <div>
                    <h3>{t(`atlas.eras.${era.key}.title`)}</h3>
                    <p>{t(`atlas.eras.${era.key}.text`)}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="patterns" className="scaffold-section scaffold-section--tint">
          <div className="scaffold-container">
            <div className="scaffold-section__head">
              <div>
                <p className="scaffold-eyebrow">{t('patterns.eyebrow')}</p>
                <h2>{t('patterns.title')}</h2>
              </div>
              <p>{t('patterns.description')}</p>
            </div>
            <div className="scaffold-patterns">
              <article className="scaffold-pattern">
                <div className="scaffold-pattern__visual" aria-hidden="true">
                  <div>
                    <span />
                    <span />
                  </div>
                </div>
                <div className="scaffold-pattern__copy">
                  <h3>{t('patterns.guided.title')}</h3>
                  <p>{t('patterns.guided.text')}</p>
                </div>
              </article>
              <article className="scaffold-pattern">
                <div className="scaffold-pattern__visual" aria-hidden="true">
                  <div>
                    <span />
                    <span />
                  </div>
                </div>
                <div className="scaffold-pattern__copy">
                  <h3>{t('patterns.editorial.title')}</h3>
                  <p>{t('patterns.editorial.text')}</p>
                </div>
              </article>
            </div>
            <div className="scaffold-actions">
              <Link
                className="scaffold-button scaffold-button--primary"
                href={'/' + locale + '/patterns'}
              >
                {t('patterns.explore')} <ArrowRight aria-hidden="true" size={17} />
              </Link>
            </div>
          </div>
        </section>

        <div className="scaffold-container">
          <ThemeStudio />
        </div>

        <section className="scaffold-section">
          <div className="scaffold-container">
            <div className="scaffold-section__head">
              <div>
                <p className="scaffold-eyebrow">{t('production.eyebrow')}</p>
                <h2>{t('production.title')}</h2>
              </div>
              <p>{t('production.description')}</p>
            </div>
            <div className="scaffold-code-formats" aria-label={t('production.formatsLabel')}>
              <span>
                <Braces aria-hidden="true" size={16} /> {t('production.cssVariables')}
              </span>
              <span>
                <Blocks aria-hidden="true" size={16} /> {t('production.reactComponents')}
              </span>
              <span>
                <Layers3 aria-hidden="true" size={16} /> {t('production.tailwindTokens')}
              </span>
              <span>
                <Languages aria-hidden="true" size={16} /> {t('production.localePatterns')}
              </span>
            </div>
            <div className="scaffold-actions">
              <Link
                className="scaffold-button scaffold-button--primary"
                href={'/' + locale + '/tasks'}
              >
                {t('production.examples')} <ArrowRight aria-hidden="true" size={17} />
              </Link>
              <a className="scaffold-button" href="#atlas">
                <BookOpen aria-hidden="true" size={17} /> {t('production.readAtlas')}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="scaffold-footer">
        <div className="scaffold-container scaffold-footer__inner">
          <p>
            {t('footer.description')}
          </p>
          <span>
            <Compass aria-hidden="true" size={17} /> {t('footer.scope')}
          </span>
        </div>
      </footer>
    </div>
  );
}
