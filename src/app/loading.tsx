export default function Loading() {
  return (
    <div className="route-loading" role="status" aria-live="polite" aria-label="Loading page">
      <div className="route-loading__inner">
        <span className="route-loading__bar" aria-hidden="true" />
        <span className="route-loading__text">Loading page…</span>
      </div>
    </div>
  );
}