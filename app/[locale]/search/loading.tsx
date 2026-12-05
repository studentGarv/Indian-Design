import { FestivalFrame, SeasonalNotice } from '@/components/design-scaffold';

export default function SearchLoading() {
  return (
    <div className="scaffold-page search-page search-loading-page">
      <FestivalFrame />
      <SeasonalNotice />
      <main id="main-content" className="search-loading" aria-labelledby="search-loading-title">
        <div className="scaffold-container">
          <div className="search-loading__intro">
            <p className="scaffold-eyebrow">Preparing Search</p>
            <h1 id="search-loading-title">Finding the clearest path…</h1>
            <p>We are checking services, help articles, and official information.</p>
            <progress aria-label="Loading Search" />
          </div>
          <div className="search-loading__layout" aria-hidden="true">
            <div className="search-loading__filter">
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="search-loading__results">
              {Array.from({ length: 3 }, (_, index) => (
                <div key={index}>
                  <span />
                  <span />
                  <span />
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
