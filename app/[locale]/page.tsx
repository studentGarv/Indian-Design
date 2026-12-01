import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Blocks, BookOpen, Braces, Compass, Languages, Layers3 } from 'lucide-react';
import { setRequestLocale } from 'next-intl/server';
import {
  FestivalFrame,
  ScaffoldHeader,
  SeasonalNotice,
  ThemeStudio,
} from '@/components/design-scaffold';

export const metadata: Metadata = {
  title: 'Indian Design Scaffold',
  description:
    'A living design scaffold for Indian digital products: accessible components, cultural context, adaptable themes, and implementation-ready foundations.',
};

const foundations = [
  {
    number: '01',
    title: 'Language before layout',
    text: 'Typography, spacing, and content patterns are tested across Indian scripts—not retrofitted after English.',
  },
  {
    number: '02',
    title: 'Context, not costume',
    text: 'Regional and historic references carry a reason and a source. Ornament supports hierarchy rather than replacing it.',
  },
  {
    number: '03',
    title: 'Accessible by default',
    text: 'Keyboard use, contrast, motion preferences, readable density, and resilient components form the stable base.',
  },
] as const;

const eras = [
  {
    time: 'c. 250 BCE',
    title: 'Inscription and civic clarity',
    text: 'Public messages carved for durability suggest direct language, strong hierarchy, and deliberate placement.',
  },
  {
    time: '12th–18th c.',
    title: 'Manuscript systems',
    text: 'Margins, folios, rubrics, and illustrated pauses offer useful editorial structures for dense information.',
  },
  {
    time: '19th–20th c.',
    title: 'Print in many scripts',
    text: 'Newspapers, tickets, calendars, and packaging reveal practical ways to balance scripts, numbers, and colour.',
  },
  {
    time: 'Today',
    title: 'One system, many contexts',
    text: 'The scaffold translates those lessons into tokens, components, content guidance, and adaptable product patterns.',
  },
] as const;

export default function HomePage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  setRequestLocale(locale);

  return (
    <div className="scaffold-page">
      <FestivalFrame />
      <SeasonalNotice />
      <ScaffoldHeader locale={locale} />

      <main id="main-content">
        <section className="scaffold-container scaffold-hero" aria-labelledby="scaffold-title">
          <div>
            <p className="scaffold-eyebrow">A living foundation for Indian digital products</p>
            <h1 id="scaffold-title">
              Design with <em>context.</em>
            </h1>
            <p className="scaffold-hero__lede">
              An adaptable, implementation-ready scaffold that brings together accessibility,
              multilingual craft, cultural research, components, and contemporary Indian visual
              expression.
            </p>
            <div className="scaffold-actions">
              <a className="scaffold-button scaffold-button--primary" href="#foundations">
                Explore the system <ArrowRight aria-hidden="true" size={17} />
              </a>
              <a className="scaffold-button" href="#theme-studio">
                Try Theme Studio
              </a>
            </div>
          </div>

          <div className="scaffold-specimen" aria-label="Multilingual type specimen">
            <div className="scaffold-specimen__card">
              <div className="scaffold-specimen__scripts" aria-hidden="true">
                <span>भारत</span>
                <span>ভারত</span>
                <span>இந்தியா</span>
              </div>
              <div className="scaffold-specimen__meta">
                <div>
                  <strong>10</strong>
                  <small>starter locales</small>
                </div>
                <div>
                  <strong>3</strong>
                  <small>expression levels</small>
                </div>
                <div>
                  <strong>4</strong>
                  <small>festival layers</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="foundations" className="scaffold-section">
          <div className="scaffold-container">
            <div className="scaffold-section__head">
              <div>
                <p className="scaffold-eyebrow">Foundations</p>
                <h2>Principles beneath the pixels</h2>
              </div>
              <p>
                A shared central system gives teams consistency. Adaptable layers let products
                change expression without changing meaning or behaviour.
              </p>
            </div>
            <div className="scaffold-card-grid">
              {foundations.map((foundation) => (
                <article className="scaffold-card" key={foundation.number}>
                  <span className="scaffold-card__number">{foundation.number}</span>
                  <h3>{foundation.title}</h3>
                  <p>{foundation.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="components" className="scaffold-section scaffold-section--ink">
          <div className="scaffold-container">
            <div className="scaffold-section__head">
              <div>
                <p className="scaffold-eyebrow">Component workshop</p>
                <h2>Stable behaviour, flexible expression</h2>
              </div>
              <p>
                Components inherit colour, density, script, and visual character through semantic
                tokens. Teams can use the CSS, React components, or Tailwind conventions.
              </p>
            </div>

            <div className="scaffold-component-stage">
              <div className="scaffold-component-sample">
                <div className="scaffold-demo-alert" role="status">
                  <strong>Your application is saved</strong>
                  <span>Continue when you are ready. No information has been submitted yet.</span>
                </div>
                <div className="scaffold-demo-buttons" aria-label="Button examples">
                  <button type="button">Primary action</button>
                  <button type="button">Secondary action</button>
                  <button type="button">Text action</button>
                </div>
              </div>
              <aside className="scaffold-token-panel">
                <h3>Semantic colour roles</h3>
                <div className="scaffold-swatches">
                  <span className="scaffold-swatch">
                    <i style={{ '--swatch': 'var(--scaffold-saffron)' } as React.CSSProperties} />
                    Action / warm
                    <code>saffron</code>
                  </span>
                  <span className="scaffold-swatch">
                    <i style={{ '--swatch': 'var(--scaffold-indigo)' } as React.CSSProperties} />
                    Information
                    <code>indigo</code>
                  </span>
                  <span className="scaffold-swatch">
                    <i style={{ '--swatch': 'var(--scaffold-green)' } as React.CSSProperties} />
                    Success
                    <code>green</code>
                  </span>
                  <span className="scaffold-swatch">
                    <i style={{ '--swatch': 'var(--scaffold-gold)' } as React.CSSProperties} />
                    Attention
                    <code>gold</code>
                  </span>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section id="atlas" className="scaffold-section">
          <div className="scaffold-container scaffold-atlas">
            <div className="scaffold-atlas__aside">
              <p className="scaffold-eyebrow">Living archive</p>
              <h2>Design Atlas</h2>
              <p>
                Historical references are presented as learning material—not as a single, flattened
                “Indian style.” State and regional atlases can be added later.
              </p>
            </div>
            <div className="scaffold-atlas__timeline">
              {eras.map((era) => (
                <article className="scaffold-era" key={era.time}>
                  <time>{era.time}</time>
                  <div>
                    <h3>{era.title}</h3>
                    <p>{era.text}</p>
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
                <p className="scaffold-eyebrow">Patterns and templates</p>
                <h2>Useful starting points, not rigid screens</h2>
              </div>
              <p>
                Combine proven navigation, forms, task flows, content pages, and dashboards while
                keeping space for product-specific needs.
              </p>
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
                  <h3>Guided task flow</h3>
                  <p>Clear status, one decision at a time, and language that lowers uncertainty.</p>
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
                  <h3>Editorial explainer</h3>
                  <p>
                    Long-form guidance with summaries, examples, and multilingual reading space.
                  </p>
                </div>
              </article>
            </div>
            <div className="scaffold-actions">
              <Link
                className="scaffold-button scaffold-button--primary"
                href={'/' + locale + '/patterns'}
              >
                Explore all patterns <ArrowRight aria-hidden="true" size={17} />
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
                <p className="scaffold-eyebrow">Use what fits your stack</p>
                <h2>From reference to production</h2>
              </div>
              <p>
                Start with tokens only, copy accessible markup, or adopt the complete component
                layer. The system is designed to be learned in pieces.
              </p>
            </div>
            <div className="scaffold-code-formats" aria-label="Supported implementation formats">
              <span>
                <Braces aria-hidden="true" size={16} /> CSS variables
              </span>
              <span>
                <Blocks aria-hidden="true" size={16} /> React components
              </span>
              <span>
                <Layers3 aria-hidden="true" size={16} /> Tailwind tokens
              </span>
              <span>
                <Languages aria-hidden="true" size={16} /> Locale patterns
              </span>
            </div>
            <div className="scaffold-actions">
              <Link
                className="scaffold-button scaffold-button--primary"
                href={'/' + locale + '/tasks'}
              >
                View existing examples <ArrowRight aria-hidden="true" size={17} />
              </Link>
              <a className="scaffold-button" href="#atlas">
                <BookOpen aria-hidden="true" size={17} /> Read the atlas
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="scaffold-footer">
        <div className="scaffold-container scaffold-footer__inner">
          <p>
            Indian Design Scaffold is an evolving design foundation. Cultural references should be
            researched, credited, and reviewed with the communities they represent.
          </p>
          <span>
            <Compass aria-hidden="true" size={17} /> Central system · regional layers later
          </span>
        </div>
      </footer>
    </div>
  );
}
