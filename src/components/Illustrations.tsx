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

export function SmallFactory({ className = 'w-40', title = 'Small enterprise workshop' }: P) {
  return (
    <svg viewBox="0 0 160 120" className={className} role="img" aria-label={title} {...base}>
      <path d="M8 104 H152" />
      <path d="M16 104 V58 L44 42 V58 L72 42 V58 L100 42 V58 H144 V104" />
      <path d="M118 58 V26 H130 V58" />
      <path d="M124 20 q6 -5 0 -10 q-6 -5 0 -10" strokeDasharray="2 2" />
      <path d="M28 72 h16 v12 h-16 z M58 72 h16 v12 h-16 z M88 72 h16 v12 h-16 z" />
      <path d="M118 104 V80 H136 V104" />
    </svg>
  )
}

export function SewingMachine({ className = 'w-40', title = 'Tailor' }: P) {
  return (
    <svg viewBox="0 0 160 120" className={className} role="img" aria-label={title} {...base}>
      <path d="M20 96 H140 V104 H20 Z" />
      <path d="M38 96 V50 Q38 40 48 40 H114 Q124 40 124 50 V66 H108 V58 H56 V96" />
      <path d="M116 66 V82 M110 82 H122" />
      <circle cx="48" cy="54" r="5" />
      <path d="M116 82 Q96 92 64 88" strokeDasharray="3 3" />
    </svg>
  )
}

export function FishingBoat({ className = 'w-40', title = 'Fishing boat' }: P) {
  return (
    <svg viewBox="0 0 160 120" className={className} role="img" aria-label={title} {...base}>
      <path d="M18 74 H142 L124 92 H36 Z" />
      <path d="M80 74 V24" />
      <path d="M80 28 L114 68 H80" />
      <path d="M36 74 L24 98 M30 86 h12" strokeDasharray="3 3" />
      <path d="M8 104 q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" />
    </svg>
  )
}

export function Hen({ className = 'w-40', title = 'Poultry farmer' }: P) {
  return (
    <svg viewBox="0 0 160 120" className={className} role="img" aria-label={title} {...base}>
      <path d="M46 88 Q38 62 60 54 Q64 36 80 40 Q92 44 88 58 Q108 50 116 66 Q120 90 94 96 H60 Q50 96 46 88 Z" />
      <path d="M72 40 q2 -8 6 -4 q3 -7 7 0" />
      <path d="M88 48 l8 3 l-8 3" />
      <circle cx="80" cy="48" r="1.5" />
      <path d="M68 96 V106 M86 96 V106 M60 106 h50" />
      <ellipse cx="130" cy="98" rx="6" ry="8" />
      <ellipse cx="144" cy="100" rx="5" ry="6.5" />
    </svg>
  )
}

/** The closing tile: a stitched "+" meaning there are many more trades. */
export function ManyMore({ className = 'w-40', title = 'And many more' }: P) {
  return (
    <svg viewBox="0 0 160 120" className={className} role="img" aria-label={title} {...base}>
      <circle cx="80" cy="60" r="40" strokeDasharray="5 4" />
      <path d="M80 42 V78 M62 60 H98" />
    </svg>
  )
}

export function FeaturePhone({ className = 'w-40', title = 'Basic keypad phone' }: P) {
  return (
    <svg viewBox="0 0 160 120" className={className} role="img" aria-label={title} {...base}>
      <path d="M62 14 H98 Q106 14 106 22 V104 Q106 112 98 112 H62 Q54 112 54 104 V22 Q54 14 62 14 Z" />
      <path d="M62 24 H98 V56 H62 Z" />
      <path d="M68 34 h20 M68 42 h14" strokeDasharray="3 2" />
      <path d="M66 66 h6 M77 66 h6 M88 66 h6 M66 76 h6 M77 76 h6 M88 76 h6 M66 86 h6 M77 86 h6 M88 86 h6 M77 96 h6" />
      <path d="M116 30 q8 8 0 16 M124 24 q14 14 0 28" strokeDasharray="3 3" />
    </svg>
  )
}
