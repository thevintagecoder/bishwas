/** Gentle river-wave section break (Bangladesh's rivers), in blue-300. */
export default function RiverDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`mx-auto w-full max-w-5xl px-6 ${className}`} aria-hidden>
      <svg viewBox="0 0 1200 40" className="h-8 w-full" preserveAspectRatio="none">
        <path
          d="M0 20 C 100 4, 200 4, 300 20 S 500 36, 600 20 S 800 4, 900 20 S 1100 36, 1200 20"
          fill="none"
          stroke="var(--color-blue-300)"
          strokeWidth="1.6"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M0 30 C 100 18, 200 18, 300 30 S 500 42, 600 30 S 800 18, 900 30 S 1100 42, 1200 30"
          fill="none"
          stroke="var(--color-blue-300)"
          strokeWidth="1.2"
          strokeDasharray="6 6"
          opacity="0.7"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  )
}
