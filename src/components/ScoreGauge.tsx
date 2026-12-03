import { useId } from 'react'

/**
 * Circular score gauge. The coloured arc is a running-stitch thread that
 * "stitches itself" round once on load (a mask is drawn in with stroke-dashoffset).
 * `fill` (0–1) comes pre-set in the mock data — nothing is calculated here.
 */
export default function ScoreGauge({
  scoreLabel,
  maxLabel,
  caption,
  fill,
  size = 200,
  onDark = false,
}: {
  scoreLabel: string
  maxLabel: string
  caption?: string
  fill: number
  size?: number
  onDark?: boolean
}) {
  const id = useId().replace(/:/g, '')
  const r = 80
  const C = 2 * Math.PI * r
  const track = onDark ? 'rgb(141 182 236 / 0.35)' : 'var(--color-mist)'
  const thread = onDark ? 'var(--color-blue-300)' : 'var(--color-blue-500)'
  const text = onDark ? 'text-white' : 'text-ink'
  const sub = onDark ? 'text-blue-300' : 'text-slate'
  return (
    <div className="relative inline-grid place-items-center" style={{ width: size, height: size }}>
      <svg viewBox="0 0 200 200" width={size} height={size} className="-rotate-90" aria-hidden>
        <defs>
          <mask id={`m${id}`}>
            <circle
              cx="100" cy="100" r={r} fill="none" stroke="white" strokeWidth="16"
              strokeDasharray={`${C * fill} ${C}`}
              strokeDashoffset={C * fill}
              className="anim-thread"
            />
          </mask>
        </defs>
        <circle cx="100" cy="100" r={r} fill="none" stroke={track} strokeWidth="10" />
        <circle cx="100" cy="100" r={r + 12} fill="none" stroke={track} strokeWidth="1" strokeDasharray="2 4" />
        <g mask={`url(#m${id})`}>
          <circle cx="100" cy="100" r={r} fill="none" stroke={thread} strokeWidth="10" strokeDasharray="9 4" strokeLinecap="round" />
        </g>
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <div className={`font-display text-[44px] font-semibold leading-none ${text}`} style={{ fontSize: size * 0.22 }}>
            {scoreLabel}
          </div>
          <div className={`mt-1 text-sm ${sub}`}>/ {maxLabel}</div>
          {caption && <div className={`mt-1 text-sm font-semibold ${onDark ? 'text-white' : 'text-blue-700'}`}>{caption}</div>}
        </div>
      </div>
    </div>
  )
}
