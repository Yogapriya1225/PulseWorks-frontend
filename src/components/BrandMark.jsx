export default function BrandMark() {
  return (
    <span className="brand-mark">
      <span className="brand-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 12h3.5l2.3-5.5 4.2 11 2.5-5.5H21" />
        </svg>
      </span>
      <span className="brand-wordmark">
        pulseworks <span>AI</span>
      </span>
    </span>
  );
}
