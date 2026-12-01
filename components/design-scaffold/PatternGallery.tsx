'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

type PatternCategory = 'all' | 'service' | 'knowledge' | 'civic' | 'culture';
type PreviewType = 'service' | 'editorial' | 'dashboard' | 'market' | 'festival' | 'discovery';

type PatternDefinition = {
  id: string;
  category: Exclude<PatternCategory, 'all'>;
  categoryLabel: string;
  title: string;
  nativeTitle: string;
  nativeLang: string;
  scriptLabel: string;
  description: string;
  bestFor: string;
  emphasis: string;
  preview: PreviewType;
  href: string;
  action: string;
};

const categories: Array<{ id: PatternCategory; label: string }> = [
  { id: 'all', label: 'All patterns' },
  { id: 'service', label: 'Public service' },
  { id: 'knowledge', label: 'Knowledge' },
  { id: 'civic', label: 'Civic systems' },
  { id: 'culture', label: 'Culture & commerce' },
];

const patterns: PatternDefinition[] = [
  {
    id: 'seva-flow',
    category: 'service',
    categoryLabel: 'Public service',
    title: 'Seva flow',
    nativeTitle: 'सेवा',
    nativeLang: 'hi',
    scriptLabel: 'Devanagari + Latin',
    description:
      'A calm, one-question-at-a-time journey with document guidance, save-and-return, and clear application status.',
    bestFor: 'Applications, registrations, permits',
    emphasis: 'Trust, progress, low uncertainty',
    preview: 'service',
    href: '/tasks',
    action: 'Open task example',
  },
  {
    id: 'granth-page',
    category: 'knowledge',
    categoryLabel: 'Knowledge',
    title: 'Granth page',
    nativeTitle: 'ગ્રંથ',
    nativeLang: 'gu',
    scriptLabel: 'Gujarati + Latin',
    description:
      'An editorial explainer shaped like a contemporary folio: summary first, framed sections, annotations, and generous reading space.',
    bestFor: 'Guidance, policy, archives, learning',
    emphasis: 'Reading rhythm, context, citations',
    preview: 'editorial',
    href: '/help',
    action: 'Open guidance example',
  },
  {
    id: 'sabha-board',
    category: 'civic',
    categoryLabel: 'Civic systems',
    title: 'Sabha board',
    nativeTitle: 'সভা',
    nativeLang: 'bn',
    scriptLabel: 'Bengali + Latin',
    description:
      'A public-facing dashboard that turns dense records into readable status bands, summaries, and accountable next actions.',
    bestFor: 'Dashboards, cases, public records',
    emphasis: 'Transparency, comparison, status',
    preview: 'dashboard',
    href: '/trust',
    action: 'Open trust example',
  },
  {
    id: 'bazaar-listing',
    category: 'culture',
    categoryLabel: 'Culture & commerce',
    title: 'Bazaar listing',
    nativeTitle: 'சந்தை',
    nativeLang: 'ta',
    scriptLabel: 'Tamil + Latin',
    description:
      'A discovery and commerce layout where maker, material, region, and provenance carry as much weight as price.',
    bestFor: 'Craft catalogues, markets, directories',
    emphasis: 'Provenance, maker identity, discovery',
    preview: 'market',
    href: '/search',
    action: 'Open discovery example',
  },
  {
    id: 'utsav-campaign',
    category: 'culture',
    categoryLabel: 'Culture & commerce',
    title: 'Utsav campaign',
    nativeTitle: 'ਉਤਸਵ',
    nativeLang: 'pa',
    scriptLabel: 'Gurmukhi + Latin',
    description:
      'A date-aware campaign shell with celebratory edges and clear event information, without letting decoration obscure the task.',
    bestFor: 'Festivals, events, seasonal programmes',
    emphasis: 'Time, place, celebration, restraint',
    preview: 'festival',
    href: '/#theme-studio',
    action: 'Open seasonal controls',
  },
  {
    id: 'yatra-discovery',
    category: 'knowledge',
    categoryLabel: 'Knowledge',
    title: 'Yatra discovery',
    nativeTitle: 'യാത്ര',
    nativeLang: 'ml',
    scriptLabel: 'Malayalam + Latin',
    description:
      'A place-led narrative that combines orientation, practical details, stories, and nearby cultural context.',
    bestFor: 'Tourism, museums, cultural trails',
    emphasis: 'Place, sequence, responsible discovery',
    preview: 'discovery',
    href: '/about',
    action: 'Open content example',
  },
];

function PatternPreview({ type }: { type: PreviewType }) {
  if (type === 'service') {
    return (
      <div className="pattern-mini pattern-mini--service">
        <div className="pattern-mini__mast">
          <span>सेवा</span>
          <i />
        </div>
        <div className="pattern-mini__steps">
          <b>1</b>
          <span />
          <b>2</b>
          <span />
          <b>3</b>
        </div>
        <div className="pattern-mini__form">
          <i />
          <i />
          <strong />
        </div>
      </div>
    );
  }

  if (type === 'editorial') {
    return (
      <div className="pattern-mini pattern-mini--editorial">
        <div className="pattern-mini__margin">
          <span>૧</span>
          <i />
          <span>૨</span>
        </div>
        <div className="pattern-mini__folio">
          <b>ગ્રંથ</b>
          <i />
          <i />
          <i />
          <em />
        </div>
      </div>
    );
  }

  if (type === 'dashboard') {
    return (
      <div className="pattern-mini pattern-mini--dashboard">
        <div className="pattern-mini__dashboard-head">
          <b>সভা</b>
          <span />
        </div>
        <div className="pattern-mini__metrics">
          <i />
          <i />
          <i />
        </div>
        <div className="pattern-mini__rows">
          <span />
          <span />
          <span />
        </div>
      </div>
    );
  }

  if (type === 'market') {
    return (
      <div className="pattern-mini pattern-mini--market">
        <div className="pattern-mini__market-head">
          <b>சந்தை</b>
          <span />
        </div>
        <div className="pattern-mini__wares">
          <i />
          <i />
          <i />
        </div>
        <div className="pattern-mini__maker">
          <span />
          <strong />
        </div>
      </div>
    );
  }

  if (type === 'festival') {
    return (
      <div className="pattern-mini pattern-mini--festival">
        <div className="pattern-mini__lights">
          {Array.from({ length: 9 }, (_, index) => (
            <i key={index} />
          ))}
        </div>
        <div className="pattern-mini__festival-copy">
          <small>Seasonal programme</small>
          <b>ਉਤਸਵ</b>
          <span />
          <strong />
        </div>
      </div>
    );
  }

  return (
    <div className="pattern-mini pattern-mini--discovery">
      <div className="pattern-mini__route">
        <i />
        <i />
        <i />
      </div>
      <div className="pattern-mini__place">
        <small>Place · Story · Practice</small>
        <b>യാത്ര</b>
        <span />
        <span />
      </div>
    </div>
  );
}

export function PatternGallery({ locale }: { locale: string }) {
  const [activeCategory, setActiveCategory] = React.useState<PatternCategory>('all');
  const visiblePatterns =
    activeCategory === 'all'
      ? patterns
      : patterns.filter((pattern) => pattern.category === activeCategory);

  return (
    <section className="pattern-gallery" aria-labelledby="pattern-gallery-title">
      <div className="pattern-gallery__head">
        <div>
          <p className="scaffold-eyebrow">Template library</p>
          <h2 id="pattern-gallery-title">Choose a proven starting point</h2>
        </div>
        <p>
          Each pattern keeps the same accessible foundation while changing its reading rhythm,
          emphasis, and cultural expression to suit the work.
        </p>
      </div>

      <div className="pattern-filters">
        <div className="pattern-filters__controls" aria-label="Filter patterns">
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              aria-pressed={activeCategory === category.id}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>
        <p className="pattern-filters__status" role="status" aria-live="polite">
          Showing {visiblePatterns.length} {visiblePatterns.length === 1 ? 'pattern' : 'patterns'}
        </p>
      </div>

      {/* Safari can remove list semantics when a list uses display: grid. */}
      {/* eslint-disable-next-line jsx-a11y/no-redundant-roles */}
      <ul className="pattern-grid" role="list">
        {visiblePatterns.map((pattern) => (
          <li key={pattern.id}>
            <article className="pattern-card" data-preview={pattern.preview}>
              <div className="pattern-card__preview" aria-hidden="true">
                <PatternPreview type={pattern.preview} />
              </div>

              <header>
                <div className="pattern-card__meta">
                  <span>{pattern.categoryLabel}</span>
                  <span>{pattern.scriptLabel}</span>
                </div>
                <h3>
                  <span lang={pattern.nativeLang}>{pattern.nativeTitle}</span>
                  {pattern.title}
                </h3>
              </header>

              <p>{pattern.description}</p>

              <dl>
                <div>
                  <dt>Best for</dt>
                  <dd>{pattern.bestFor}</dd>
                </div>
                <div>
                  <dt>Emphasis</dt>
                  <dd>{pattern.emphasis}</dd>
                </div>
              </dl>

              <footer>
                <Link href={'/' + locale + pattern.href}>
                  {pattern.action} <ArrowUpRight aria-hidden="true" size={17} />
                </Link>
              </footer>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
