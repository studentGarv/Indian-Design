import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Compass } from 'lucide-react';
import { setRequestLocale } from 'next-intl/server';
import {
  ComponentCatalogue,
  FestivalFrame,
  ScaffoldHeader,
  SeasonalNotice,
} from '@/components/design-scaffold';

export const metadata: Metadata = {
  title: 'Components',
  description:
    'Accessible, adaptable components for Indian digital products, with live examples and implementation guidance.',
};

export default function ComponentsPage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  setRequestLocale(locale);

  return (
    <div className="scaffold-page catalogue-page">
      <FestivalFrame />
      <SeasonalNotice />
      <ScaffoldHeader locale={locale} />

      <main id="main-content" className="catalogue-main">
        <header className="scaffold-container catalogue-hero">
          <div className="catalogue-hero__copy">
            <p className="scaffold-eyebrow">Component workshop</p>
            <h1>
              Building blocks,
              <br />
              <em>with Indian rhythm.</em>
            </h1>
            <p className="catalogue-hero__lede">
              Production-ready controls for multilingual, public-facing work. Their behaviour and
              meaning stay stable while script, density, colour, and cultural expression adapt to
              the context around them.
            </p>
            <div className="scaffold-actions">
              <Link className="scaffold-button" href={'/' + locale + '#components'}>
                <ArrowLeft aria-hidden="true" size={17} /> Back to overview
              </Link>
              <Link
                className="scaffold-button scaffold-button--secondary"
                href={'/' + locale + '/patterns'}
              >
                See patterns <ArrowUpRight aria-hidden="true" size={17} />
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
            <div className="catalogue-summary" aria-label="Catalogue summary">
              <div>
                <strong>6</strong>
                <span>component groups</span>
              </div>
              <div>
                <strong>10+</strong>
                <span>documented primitives</span>
              </div>
              <div>
                <strong>10</strong>
                <span>supported languages</span>
              </div>
              <div>
                <strong>1</strong>
                <span>shared foundation</span>
              </div>
            </div>
            <figcaption id="catalogue-ledger-caption">
              One component grammar, prepared for many scripts and product contexts.
            </figcaption>
          </figure>
        </header>

        <section className="catalogue-foundation" aria-labelledby="catalogue-foundation-title">
          <div className="scaffold-container catalogue-foundation__inner">
            <div>
              <p className="scaffold-eyebrow">The stable layer</p>
              <h2 id="catalogue-foundation-title">Meaning does not change with the motif.</h2>
            </div>
            {/* Safari can remove list semantics from grid lists with custom styling. */}
            {/* eslint-disable-next-line jsx-a11y/no-redundant-roles */}
            <ol className="catalogue-foundation__list" role="list">
              <li>
                <span>01</span>
                <strong>Behaviour first</strong>
                <p>Keyboard, focus, validation, and status remain predictable.</p>
              </li>
              <li>
                <span>02</span>
                <strong>Script ready</strong>
                <p>Controls grow, wrap, and read naturally across Indian scripts.</p>
              </li>
              <li>
                <span>03</span>
                <strong>Contextual expression</strong>
                <p>Colour and geometry add character without changing meaning.</p>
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
          <p>
            These examples use the same components available to product teams. Behaviour and meaning
            remain consistent across visual styles and cultural layers.
          </p>
          <span>
            <Compass aria-hidden="true" size={17} /> Accessible base · adaptable expression
          </span>
        </div>
      </footer>
    </div>
  );
}
