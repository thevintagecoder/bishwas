import type { ReactNode } from 'react'

/**
 * A card edged with a fine "running stitch" (nakshi kantha) line.
 * The stitch is an SVG rect with stroke-dasharray, inset a few px from the edge.
 */
export default function StitchCard({
  children,
  className = '',
  tone = 'white',
  stitch = 'blue-300',
  as: Tag = 'div',
}: {
  children: ReactNode
  className?: string
  tone?: 'white' | 'mist' | 'ink'
  stitch?: 'blue-300' | 'blue-500' | 'caution' | 'good' | 'risk'
  as?: 'div' | 'section' | 'article'
}) {
  const bg = tone === 'mist' ? 'bg-mist' : tone === 'ink' ? 'bg-ink text-white' : 'bg-white'
  const stroke = `var(--color-${stitch})`
  return (
    <Tag className={`relative rounded-[14px] ${bg} ${className}`}>
      <svg className="pointer-events-none absolute inset-[5px] h-[calc(100%-10px)] w-[calc(100%-10px)] overflow-visible" aria-hidden>
        <rect x="0" y="0" width="100%" height="100%" rx="10" fill="none" stroke={stroke} strokeWidth="1.4" strokeDasharray="6 4" strokeLinecap="round" />
      </svg>
      <div className="relative">{children}</div>
    </Tag>
  )
}
