/** A horizontal running-stitch divider. */
export default function StitchLine({ className = '', color = 'blue-300' }: { className?: string; color?: string }) {
  return (
    <svg className={`block h-[2px] w-full ${className}`} preserveAspectRatio="none" viewBox="0 0 100 2" aria-hidden>
      <line x1="0" y1="1" x2="100" y2="1" stroke={`var(--color-${color})`} strokeWidth="2" strokeDasharray="3 2" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}
