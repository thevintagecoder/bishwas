/**
 * A basic keypad phone (inline SVG, same line style as the other illustrations)
 * with a prepared mock SMS placed over its screen.
 */
export default function SmsPhone({ message, label }: { message: string; label: string }) {
  return (
    <figure className="relative mx-auto w-[220px]" aria-label={label}>
      <svg viewBox="0 0 220 400" className="w-full" aria-hidden fill="none" stroke="var(--color-blue-700)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M40 8 H180 Q206 8 206 34 V366 Q206 392 180 392 H40 Q14 392 14 366 V34 Q14 8 40 8 Z" fill="var(--color-white)" />
        <path d="M92 24 H128" />
        <rect x="30" y="40" width="160" height="176" rx="8" fill="var(--color-mist)" />
        <path d="M70 236 H150 Q160 236 160 246 V258 Q160 268 150 268 H70 Q60 268 60 258 V246 Q60 236 70 236 Z" />
        <circle cx="110" cy="252" r="5" />
        <path d="M30 244 h18 M172 244 h18" />
        {[0, 1, 2, 3].map((r) =>
          [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={38 + c * 52} y={282 + r * 26} width="40" height="16" rx="8" />),
        )}
      </svg>
      <div className="absolute top-[11%] right-[15%] left-[15%] h-[43%] overflow-hidden p-2">
        <div className="text-[10px] font-semibold tracking-wider text-blue-700">SMS · 16xxx</div>
        <p className="mt-1 text-[12.5px] leading-snug text-ink">{message}</p>
      </div>
    </figure>
  )
}
