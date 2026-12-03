/** Static horizontal bar chart in plain SVG/HTML. Values come straight from mock data. */
export type Bar = { label: string; value: number; display: string; note?: string }

export default function BarChart({ bars, max = 100, ariaLabel }: { bars: Bar[]; max?: number; ariaLabel: string }) {
  return (
    <div role="img" aria-label={ariaLabel} className="space-y-3">
      {bars.map((b) => (
        <div key={b.label}>
          <div className="mb-1 flex items-baseline justify-between gap-2 text-sm">
            <span className="text-ink">{b.label}</span>
            <span className="font-semibold tabular-nums text-ink">{b.display}</span>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-mist">
            <div className="h-full rounded-full bg-blue-500 transition-[width] duration-500" style={{ width: `${(b.value / max) * 100}%` }} />
          </div>
          {b.note && <div className="mt-1 text-xs text-slate">{b.note}</div>}
        </div>
      ))}
    </div>
  )
}
