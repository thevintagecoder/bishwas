/**
 * Single-line-stroke illustrations (tea stall, rickshaw, vegetable cart, village shop).
 * All drawn with the same 1.8px stroke in blue-700, no fills.
 */
type P = { className?: string; title?: string }
const base = {
  fill: 'none',
  stroke: 'var(--color-blue-700)',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

export function TeaStall({ className = 'w-40', title = 'Tea stall' }: P) {
  return (
    <svg viewBox="0 0 160 120" className={className} role="img" aria-label={title} {...base}>
      <path d="M20 40 L80 18 L140 40" />
      <path d="M20 40 Q35 50 50 40 Q65 50 80 40 Q95 50 110 40 Q125 50 140 40" />
      <path d="M30 44 V104 M130 44 V104 M22 104 H138" />
      <path d="M40 78 H120 V104" />
      <path d="M52 66 h14 v12 h-14 z M66 69 q6 0 6 4 t-6 4" />
      <path d="M56 60 q2 -4 0 -7 M62 60 q2 -4 0 -7" strokeDasharray="2 2" />
      <path d="M88 78 V64 h18 v14 M92 64 v-6 h10 v6" />
    </svg>
  )
}

export function Rickshaw({ className = 'w-40', title = 'Rickshaw' }: P) {
  return (
    <svg viewBox="0 0 160 120" className={className} role="img" aria-label={title} {...base}>
      <circle cx="40" cy="92" r="16" />
      <circle cx="122" cy="92" r="12" />
      <path d="M40 92 L70 92 L96 64 L122 92" />
      <path d="M20 40 Q40 22 66 34 L66 70 L28 70 Q20 60 20 40 Z" />
      <path d="M30 70 V82 M66 50 H96 M96 64 l10 -20 h10" />
      <path d="M26 46 q10 -8 26 -2" strokeDasharray="3 3" />
    </svg>
  )
}

export function VegCart({ className = 'w-40', title = 'Vegetable cart' }: P) {
  return (
    <svg viewBox="0 0 160 120" className={className} role="img" aria-label={title} {...base}>
      <path d="M18 60 H130 L122 84 H26 Z" />
      <circle cx="44" cy="96" r="10" />
      <circle cx="108" cy="96" r="10" />
      <path d="M130 60 L146 48" />
      <path d="M32 60 q6 -14 16 0 M50 60 q8 -18 18 0 M70 60 q6 -12 14 0 M86 60 q8 -16 18 0 M104 60 q6 -12 14 0" />
      <path d="M58 44 l4 -8 M96 46 l3 -9" />
    </svg>
  )
}

export function VillageShop({ className = 'w-40', title = 'Village shop' }: P) {
  return (
    <svg viewBox="0 0 160 120" className={className} role="img" aria-label={title} {...base}>
      <path d="M14 50 L80 16 L146 50" />
      <path d="M26 46 V104 H134 V46" />
      <path d="M44 104 V68 H80 V104" />
      <path d="M94 66 H122 V86 H94 Z M108 66 V86" />
      <path d="M10 104 H150" />
      <path d="M54 30 h52" strokeDasharray="3 3" />
    </svg>
  )
}
