import { ShieldCheck, ShieldAlert, ShieldQuestion, AlertTriangle, CheckCircle2, CircleDot } from 'lucide-react'
import type { ReactNode } from 'react'

export type Tone = 'good' | 'caution' | 'risk' | 'neutral'

const toneStyle: Record<Tone, { bg: string; fg: string }> = {
  // Text stays ink for AA contrast; colour lives in the icon, border and tint.
  good: { bg: 'color-mix(in srgb, var(--color-good) 12%, white)', fg: 'var(--color-good)' },
  caution: { bg: 'color-mix(in srgb, var(--color-caution) 14%, white)', fg: 'var(--color-caution)' },
  risk: { bg: 'color-mix(in srgb, var(--color-risk) 11%, white)', fg: 'var(--color-risk)' },
  neutral: { bg: 'var(--color-mist)', fg: 'var(--color-blue-700)' },
}

/** Status pill. Status colours are used ONLY here (badges and flags). */
export function StatusPill({ tone, children, icon, className = '', wrap = false }: { tone: Tone; children: ReactNode; icon?: ReactNode; className?: string; wrap?: boolean }) {
  const s = toneStyle[tone]
  const defaultIcon =
    tone === 'good' ? <CheckCircle2 size={14} /> : tone === 'caution' ? <CircleDot size={14} /> : tone === 'risk' ? <AlertTriangle size={14} /> : null
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold text-ink ${wrap ? 'max-w-full' : 'whitespace-nowrap'} ${className}`}
      style={{ background: s.bg, boxShadow: `inset 0 0 0 1px ${s.fg}` }}
    >
      <span style={{ color: s.fg }} className="inline-flex" aria-hidden>
        {icon ?? defaultIcon}
      </span>
      {children}
    </span>
  )
}

export type TrustLevel = 'high' | 'medium' | 'low'

export const trustTone: Record<TrustLevel, Tone> = { high: 'good', medium: 'caution', low: 'risk' }

/** Data-trust badge: High / Medium / Low. */
export default function TrustBadge({ level, label }: { level: TrustLevel; label: string }) {
  const icon =
    level === 'high' ? <ShieldCheck size={14} /> : level === 'medium' ? <ShieldQuestion size={14} /> : <ShieldAlert size={14} />
  return (
    <StatusPill tone={trustTone[level]} icon={icon}>
      {label}
    </StatusPill>
  )
}
