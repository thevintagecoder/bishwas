export type RingMember = {
  id: string
  initials: string
  name: string
  loan: 'received' | 'next' | 'waiting'
  vouched: boolean
  needsSupport?: boolean
}

/**
 * Shathi Circle drawn as members on a ring joined by stitched thread.
 * Each on-time week is one stitch on the outer ring; they appear one by one.
 * A member who may need support is joined by a softer dotted thread — never red.
 */
export default function CircleRing({ members, stitches, label }: { members: RingMember[]; stitches: number; label: string }) {
  const cx = 160
  const cy = 160
  const R = 104
  const pos = members.map((_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / members.length
    return { x: cx + R * Math.cos(a), y: cy + R * Math.sin(a), a }
  })
  const stitchR = 138
  const stitchMarks = Array.from({ length: stitches }, (_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 24
    const da = 0.09
    return {
      x1: cx + stitchR * Math.cos(a - da),
      y1: cy + stitchR * Math.sin(a - da),
      x2: cx + stitchR * Math.cos(a + da),
      y2: cy + stitchR * Math.sin(a + da),
    }
  })
  return (
    <svg viewBox="0 0 320 320" className="mx-auto w-full max-w-[300px]" role="img" aria-label={label}>
      {/* faint full stitch track: 24 weeks */}
      <circle cx={cx} cy={cy} r={stitchR} fill="none" stroke="var(--color-mist)" strokeWidth="3" />
      {stitchMarks.map((s, i) => (
        <line
          key={i}
          {...s}
          stroke="var(--color-blue-500)"
          strokeWidth="3"
          strokeLinecap="round"
          className="anim-stitch"
          style={{ animationDelay: `${300 + i * 110}ms` }}
        />
      ))}
      {/* threads between neighbours */}
      {pos.map((p, i) => {
        const q = pos[(i + 1) % pos.length]
        const soft = members[i].needsSupport || members[(i + 1) % members.length].needsSupport
        return (
          <path
            key={i}
            d={`M ${p.x} ${p.y} A ${R} ${R} 0 0 1 ${q.x} ${q.y}`}
            fill="none"
            stroke={soft ? 'var(--color-blue-300)' : 'var(--color-blue-700)'}
            strokeWidth={soft ? 2 : 2.2}
            strokeDasharray={soft ? '1.5 5' : '8 5'}
            strokeLinecap="round"
          />
        )
      })}
      {/* members */}
      {members.map((m, i) => {
        const p = pos[i]
        const fill = m.loan === 'received' ? 'var(--color-blue-700)' : m.loan === 'next' ? 'var(--color-white)' : 'var(--color-mist)'
        const fg = m.loan === 'received' ? 'var(--color-white)' : 'var(--color-ink)'
        return (
          <g key={m.id}>
            <circle cx={p.x} cy={p.y} r="25" fill={fill} stroke="var(--color-blue-700)" strokeWidth="1.6" strokeDasharray={m.loan === 'next' ? '4 3' : undefined} />
            <text x={p.x} y={p.y + 5} textAnchor="middle" fontSize="15" fontWeight="600" fill={fg} style={{ fontFamily: 'var(--font-bn)' }}>
              {m.initials}
            </text>
            {m.vouched && (
              <g transform={`translate(${p.x + 15} ${p.y - 22})`}>
                <circle r="8" fill="var(--color-white)" stroke="var(--color-good)" strokeWidth="1.4" />
                <path d="M -3.5 0 L -1 2.5 L 3.5 -2.5" fill="none" stroke="var(--color-good)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            )}
          </g>
        )
      })}
    </svg>
  )
}
