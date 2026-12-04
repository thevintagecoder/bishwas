import { BadgeCheck } from 'lucide-react'
import ScoreGauge from './ScoreGauge'

type Props = {
  holder: string
  holderSub?: string
  scoreLabel: string
  maxLabel: string
  bandLabel: string
  fill: number
  issuedLabel: string
  /** optional extra field, e.g. "Current loan limit" */
  limitLabel?: string
  limit?: string
  issued: string
  expiresLabel: string
  expires: string
  verifiedLabel: string
  passportNo: string
  compact?: boolean
}

/** The Credit Passport: a navy booklet cover with a stitched border and a verified seal. */
export default function CreditPassport(p: Props) {
  return (
    <div className="relative overflow-hidden rounded-[16px] bg-ink text-white shadow-[var(--shadow-booklet)]">
      {/* booklet spine */}
      <div className="absolute inset-y-0 left-0 w-3 bg-blue-700" aria-hidden />
      <svg className="pointer-events-none absolute inset-[10px] left-[22px] h-[calc(100%-20px)] w-[calc(100%-32px)] overflow-visible" aria-hidden>
        <rect width="100%" height="100%" rx="10" fill="none" stroke="var(--color-blue-300)" strokeWidth="1.4" strokeDasharray="7 5" strokeLinecap="round" />
      </svg>
      <div className={`relative pl-9 pr-6 ${p.compact ? 'py-5' : 'py-7'}`}>
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-300">Credit Passport</div>
            <div className="font-bn-serif text-lg leading-tight text-white" lang="bn" style={{ fontFamily: 'var(--font-bn-serif)' }}>
              ক্রেডিট পাসপোর্ট
            </div>
          </div>
          <Seal label={p.verifiedLabel} />
        </div>

        <div className={`flex ${p.compact ? 'flex-row items-center gap-4' : 'flex-col items-center gap-3'} mt-4`}>
          <ScoreGauge scoreLabel={p.scoreLabel} maxLabel={p.maxLabel} caption={p.bandLabel} fill={p.fill} size={p.compact ? 128 : 210} onDark />
          <div className={p.compact ? 'min-w-0' : 'text-center'}>
            <div className="text-[11px] uppercase tracking-[0.14em] text-blue-300">Holder</div>
            <div className="text-xl font-semibold leading-tight">{p.holder}</div>
            {p.holderSub && <div className="text-sm text-blue-300">{p.holderSub}</div>}
            <div className={`mt-2 grid grid-cols-2 gap-x-4 text-xs ${p.compact ? '' : 'mx-auto max-w-[260px] text-left'}`}>
              <div>
                <div className="text-blue-300">{p.issuedLabel}</div>
                <div className="font-medium">{p.issued}</div>
              </div>
              <div>
                <div className="text-blue-300">{p.expiresLabel}</div>
                <div className="font-medium">{p.expires}</div>
              </div>
              {p.limitLabel && p.limit && (
                <div className="col-span-2 mt-2">
                  <div className="text-blue-300">{p.limitLabel}</div>
                  <div className="font-medium">{p.limit}</div>
                </div>
              )}
            </div>
          </div>
        </div>
        {!p.compact && <div className="mt-4 text-center font-mono text-[11px] tracking-[0.2em] text-blue-300">{p.passportNo}</div>}
      </div>
    </div>
  )
}

function Seal({ label }: { label: string }) {
  return (
    <div className="relative grid h-14 w-14 shrink-0 place-items-center" title={label}>
      <svg viewBox="0 0 56 56" className="absolute inset-0" aria-hidden>
        <circle cx="28" cy="28" r="26" fill="none" stroke="var(--color-blue-300)" strokeWidth="1.2" strokeDasharray="3 3" />
        <circle cx="28" cy="28" r="20" fill="var(--color-blue-700)" />
      </svg>
      <BadgeCheck size={22} strokeWidth={1.75} className="relative text-white" aria-hidden />
      <span className="absolute -bottom-4 text-[9px] font-semibold uppercase tracking-wider text-blue-300">{label}</span>
    </div>
  )
}
