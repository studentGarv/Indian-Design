import type { Metadata } from 'next';
import { Compass } from 'lucide-react';
import { setRequestLocale } from 'next-intl/server';
import {
  FestivalFrame,
  PatternGallery,
  ScaffoldHeader,
  SeasonalNotice,
} from '@/components/design-scaffold';

export const metadata: Metadata = {
  title: 'Patterns and templates',
  description:
    'Adaptable Indian digital design patterns for public services, knowledge, civic systems, culture, and commerce.',
};

const principles = [
  {
    number: '01',
    title: 'Script carries identity',
    text: 'Indic scripts appear as real content and typographic structure, not as a decorative texture behind English.',
  },
  {
    number: '02',
    title: 'Frames guide reading',
    text: 'Rules, margins, and compartments borrow the clarity of folios and civic print to organise modern interfaces.',
  },
  {
    number: '03',
    title: 'Colour has a job',
    text: 'Sindoor, indigo, haldi, leaf, and paper tones signal hierarchy while semantic states keep stable meanings.',
  },
  {
    number: '04',
    title: 'Motifs stay contextual',
    text: 'Geometry and seasonal details support a specific story. They never replace usability or flatten regional culture.',
  },
] as const;

export default function PatternsPage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  setRequestLocale(locale);

  return (
    <div className="scaffold-page pattern-page">
      <FestivalFrame />
      <SeasonalNotice />
      <ScaffoldHeader locale={locale} />

      <main id="main-content" className="pattern-main">
        <header className="scaffold-container pattern-hero">
          <div className="pattern-hero__copy">
            <p className="scaffold-eyebrow">Patterns and templates</p>
            <h1>
              Familiar in India.
              <br />
              <em>Useful everywhere.</em>
            </h1>
            <p>
              A modern pattern library shaped by multilingual reading, public-service realities,
              manuscript framing, civic print, living craft, and seasonal expression.
            </p>
          </div>

          <figure className="pattern-folio-showcase">
            <div className="pattern-folio-showcase__top" aria-hidden="true">
              <span>भारत</span>
              <span>ভারত</span>
              <span>இந்தியா</span>
              <span>ਭਾਰਤ</span>
            </div>
            <div className="pattern-folio-showcase__body" aria-hidden="true">
              <div className="pattern-folio-showcase__note">
                <span>०१</span>
                <i />
                <span>०२</span>
              </div>
              <div className="pattern-folio-showcase__text">
                <small>One system · many reading traditions</small>
                <strong>रूप · रूपம் · রূপ</strong>
                <i />
                <i />
                <i />
              </div>
              <div className="pattern-folio-showcase__image">
                <span />
              </div>
            </div>
            <figcaption>
              A contemporary folio: annotation, text, and image keep distinct roles inside one
              adaptable frame.
            </figcaption>
          </figure>
        </header>

        <section className="pattern-principles" aria-labelledby="pattern-principles-title">
          <div className="scaffold-container">
            <div className="pattern-principles__intro">
              <p className="scaffold-eyebrow">A shared Indian visual grammar</p>
              <h2 id="pattern-principles-title">Structure before decoration</h2>
            </div>
            <div className="pattern-principles__grid">
              {principles.map((principle) => (
                <article key={principle.number}>
                  <span>{principle.number}</span>
                  <h3>{principle.title}</h3>
                  <p>{principle.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <div className="scaffold-container">
          <PatternGallery locale={locale} />

          <aside className="pattern-source-note" aria-labelledby="pattern-source-title">
            <div>
              <p className="scaffold-eyebrow">Reference discipline</p>
              <h2 id="pattern-source-title">Borrow structure, not costume</h2>
            </div>
            <div>
              <p>
                The folio framing and margin logic are informed by documented Indian manuscript
                traditions. The component structure follows contemporary multilingual and
                accessibility guidance. Regional patterns should still be researched and reviewed
                with the communities they represent.
              </p>
              <div className="pattern-source-note__links">
                <a href="https://ignca.gov.in/illustrated-manuscripts/">IGNCA manuscripts</a>
                <a href="https://www.ux4g.gov.in/foundations?lang=en">UX4G foundations</a>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <footer className="scaffold-footer">
        <div className="scaffold-container scaffold-footer__inner">
          <p>
            These are central patterns, not claims of one universal Indian style. Regional and
            state-specific layers come after the shared system is stable.
          </p>
          <span>
            <Compass aria-hidden="true" size={17} /> Shared foundation · contextual expression
          </span>
        </div>
      </footer>
    </div>
  );
}
