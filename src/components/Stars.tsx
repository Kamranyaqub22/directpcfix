/** Renders a 1–5 star rating (accessible). */
export function Stars({ value, className = '' }: { value: number; className?: string }) {
  const rounded = Math.round(value)
  return (
    <span className={`inline-flex items-center gap-0.5 text-gold-400 ${className}`} role="img" aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" className="h-4 w-4" fill={i < rounded ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19.6l1-5.8-4.3-4.1 5.9-.9L12 3.5z" strokeLinejoin="round" />
        </svg>
      ))}
    </span>
  )
}
