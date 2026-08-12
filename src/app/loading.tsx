export default function Loading() {
  return (
    <div className="app-frame route-loading" aria-busy="true" aria-live="polite">
      <div className="site-header loading-header">
        <div className="site-header-inner">
          <div className="loading-brand">
            <span className="skeleton skeleton-mark" />
            <span className="skeleton skeleton-word" />
          </div>
          <div className="loading-nav">
            <span className="skeleton skeleton-nav-item" />
            <span className="skeleton skeleton-nav-item" />
            <span className="skeleton skeleton-nav-item skeleton-nav-wide" />
          </div>
          <span className="skeleton skeleton-button" />
        </div>
      </div>
      <main className="page-shell loading-shell">
        <span className="skeleton skeleton-kicker" />
        <span className="skeleton skeleton-title" />
        <span className="skeleton skeleton-copy" />
        <div className="loading-grid">
          <span className="skeleton skeleton-card" />
          <span className="skeleton skeleton-card" />
          <span className="skeleton skeleton-card" />
        </div>
      </main>
    </div>
  );
}
