import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Compass } from 'lucide-react';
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
    <div className="scaffold-page">
      <FestivalFrame />
      <SeasonalNotice />
      <ScaffoldHeader locale={locale} />

      <main id="main-content" className="catalogue-main">
        <header className="scaffold-container catalogue-hero">
          <div>
            <p className="scaffold-eyebrow">Component workshop</p>
            <h1>Useful pieces, explained.</h1>
            <p className="catalogue-hero__lede">
              Production components with live behaviour, accessibility notes, responsive examples,
              and small implementation samples. Their structure stays stable while colour, density,
              cultural expression, and seasonal layers adapt around them.
            </p>
            <div className="scaffold-actions">
              <Link className="scaffold-button" href={'/' + locale + '#components'}>
                <ArrowLeft aria-hidden="true" size={17} /> Back to overview
              </Link>
            </div>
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
              <strong>3</strong>
              <span>density modes</span>
            </div>
            <div>
              <strong>1</strong>
              <span>shared foundation</span>
            </div>
          </div>
        </header>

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
