export default function SystemBanner() {
  const mode = (import.meta.env.MODE || 'development').toUpperCase();
  return (
    <div className="env-pill">
      <span className="env-dot" aria-hidden="true" />
      <span>{mode} ENVIRONMENT</span>
    </div>
  );
}
