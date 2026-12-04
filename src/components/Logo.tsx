export function Mark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" className="mark">
      <circle cx="50" cy="50" r="38" fill="none" stroke="#fff" strokeWidth="16" />
      <circle className="mark-dot" cx="50" cy="50" r="17" fill="#ff5a1f" />
    </svg>
  );
}

export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`wordmark ${className}`} aria-label="Arcadoff">
      <span aria-hidden="true">ARCAD</span>
      <span className="wm-o" aria-hidden="true">
        <i />
      </span>
      <span aria-hidden="true">FF</span>
    </span>
  );
}
