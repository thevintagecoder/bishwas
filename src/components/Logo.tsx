import { Link } from 'react-router-dom'

/** Wordmark: a stitched ring (the trust thread) + name in both scripts. */
export default function Logo({ to = '/', light = false }: { to?: string; light?: boolean }) {
  return (
    <Link to={to} className="inline-flex items-center gap-2.5" aria-label="Bishwas home">
      <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0" aria-hidden>
        <rect width="32" height="32" rx="9" fill={light ? 'var(--color-white)' : 'var(--color-ink)'} />
        <circle cx="16" cy="16" r="9" fill="none" stroke={light ? 'var(--color-blue-700)' : 'var(--color-blue-300)'} strokeWidth="2" strokeDasharray="3 2.4" strokeLinecap="round" />
        <circle cx="16" cy="16" r="3" fill={light ? 'var(--color-blue-700)' : 'var(--color-mist)'} />
      </svg>
      <span className={`flex items-baseline gap-1.5 ${light ? 'text-white' : 'text-ink'}`}>
        <span className="font-serif text-xl font-semibold" style={{ fontFamily: 'var(--font-serif)' }}>Bishwas</span>
        <span className="text-lg" style={{ fontFamily: 'var(--font-bn-serif)' }} lang="bn">বিশ্বাস</span>
      </span>
    </Link>
  )
}
