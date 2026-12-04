import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Moon, Wallet, Building2, CheckCircle2, Lock, Star, Package, HeartHandshake, Info, FileText } from 'lucide-react'
import { useLang } from '../../i18n/LangContext'
import { loansS as S } from '../../i18n/strings'
import { normalOffers, murabahaOffers, ladder, payoutNote } from '../../data/loans'
import { useDemo } from '../../state/DemoContext'
import StitchCard from '../../components/StitchCard'

export default function Loans() {
  const { t, n, tk } = useLang()
  const { mode, setMode } = useDemo()
  const [params] = useSearchParams()
  const [applied, setApplied] = useState<string | null>(null)

  useEffect(() => {
    const m = params.get('mode')
    if (m === 'shariah' || m === 'normal') setMode(m)
  }, [params, setMode])

  return (
    <div className="space-y-5 px-4 py-5">
      <h1 className="text-2xl font-semibold text-ink">{t(S.title)}</h1>

      <div role="tablist" className="grid grid-cols-2 rounded-xl bg-mist p-1">
        {(['normal', 'shariah'] as const).map((m) => (
          <button
            key={m}
            role="tab"
            type="button"
            aria-selected={mode === m}
            onClick={() => { setMode(m); setApplied(null) }}
            className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-base font-semibold transition-colors duration-300 ${mode === m ? 'bg-blue-700 text-white' : 'text-blue-700'}`}
          >
            {m === 'normal' ? <Wallet size={18} /> : <Moon size={18} />}
            {m === 'normal' ? t(S.normalMode) : t(S.shariahMode)}
          </button>
        ))}
      </div>

      {mode === 'normal' ? (
        <div className="space-y-4">
          {normalOffers.map((o) => {
            const Card = o.recommended ? StitchCard : 'div'
            return (
              <Card key={o.id} className={`rounded-[14px] p-5 ${o.recommended ? '' : 'border border-mist'}`}>
                {o.recommended && (
                  <div className="mb-2 inline-flex items-center gap-1 rounded-full bg-mist px-2.5 py-1 text-xs font-semibold text-blue-700">
                    <Star size={13} /> {t(S.best)}
                  </div>
                )}
                <div className="flex items-center gap-2 font-semibold text-ink">
                  <Building2 size={18} className="shrink-0 text-blue-700" /> {t(o.lender)}
                </div>
                <dl className="mt-4 grid grid-cols-3 gap-2">
                  <Fig label={t(S.amount)} value={tk(o.amount)} big />
                  <Fig label={t(S.fee)} value={tk(o.fee)} />
                  <Fig label={t(S.total)} value={tk(o.total)} />
                </dl>
                <p className="mt-2 text-sm text-slate">{t(o.term)}</p>
                <ApplyButton applied={applied === o.id} onApply={() => setApplied(o.id)} label={t(S.apply)} done={t(S.applied)} />
              </Card>
            )
          })}
        </div>
      ) : (
        <div className="space-y-4">
          {murabahaOffers.map((o, i) => {
            const Card = i === 0 ? StitchCard : 'div'
            return (
              <Card key={o.id} className={`rounded-[14px] p-5 ${i === 0 ? '' : 'border border-mist'}`}>
                <div className="mb-2 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-blue-700 px-2.5 py-1 text-xs font-semibold text-white">
                    <Moon size={13} /> {t(S.murabaha)}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-mist px-2.5 py-1 text-xs font-semibold text-blue-700">{t(S.fixed)}</span>
                </div>
                <div className="flex items-center gap-2 font-semibold text-ink">
                  <Building2 size={18} className="shrink-0 text-blue-700" /> {t(o.lender)}
                </div>
                <dl className="mt-4 grid grid-cols-2 gap-3">
                  <Fig label={t(S.stock)} value={tk(o.stock)} big icon={<Package size={14} />} />
                  <Fig label={`${t(S.payBack)} · ${n(o.months)} ${t(S.over)}`} value={tk(o.total)} big />
                </dl>
                <p className="mt-3 text-base leading-relaxed text-ink">{t(o.summary)}</p>
                <p className="mt-2 flex items-start gap-1.5 text-sm text-slate">
                  <HeartHandshake size={15} className="mt-0.5 shrink-0 text-blue-700" /> {t(o.note)}
                </p>
                <ApplyButton applied={applied === o.id} onApply={() => setApplied(o.id)} label={t(S.apply)} done={t(S.applied)} />
              </Card>
            )
          })}
        </div>
      )}

      <section>
        <h2 className="text-xl font-semibold text-ink">{t(S.ladder)}</h2>
        <p className="text-sm text-slate">{t(S.ladderSub)}</p>
        <div className="mt-4 flex items-end gap-1.5">
          {ladder.map((step, i) => (
            <div key={i} className="flex flex-1 flex-col items-center">
              <div className="mb-1 min-h-8 text-center text-[11px] leading-tight text-slate">{t(step.label)}</div>
              <div
                className={`flex w-full flex-col items-center justify-start rounded-t-[12px] pt-3 ${
                  step.status === 'done' ? 'bg-blue-700 text-white' : step.status === 'current' ? 'border-[1.5px] border-b-0 border-dashed border-blue-700 bg-mist text-ink' : 'bg-mist text-slate'
                }`}
                style={{ height: 56 + i * 26 }}
              >
                {step.status === 'done' ? <CheckCircle2 size={18} /> : step.status === 'locked' ? <Lock size={16} /> : <Star size={18} className="text-blue-700" />}
                <div className="mt-1 font-serif text-[13px] font-semibold sm:text-base">{tk(step.amount)}</div>
              </div>
            </div>
          ))}
        </div>
        <svg viewBox="0 0 100 2" preserveAspectRatio="none" className="h-[2px] w-full" aria-hidden>
          <line x1="0" y1="1" x2="100" y2="1" stroke="var(--color-blue-700)" strokeWidth="2" strokeDasharray="4 3" vectorEffect="non-scaling-stroke" />
        </svg>
        <Link to="/app/link" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-blue-700 underline-offset-2 hover:underline">
          <FileText size={15} /> {t(S.ladderDocs)}
        </Link>
      </section>

      <p className="flex items-start gap-2 rounded-[14px] bg-mist p-4 text-sm text-ink">
        <Info size={18} className="mt-0.5 shrink-0 text-blue-700" /> {t(payoutNote)}
      </p>
    </div>
  )
}

function Fig({ label, value, big, icon }: { label: string; value: string; big?: boolean; icon?: React.ReactNode }) {
  return (
    <div>
      <dt className="flex items-center gap-1 text-xs text-slate">{icon}{label}</dt>
      <dd className={`font-serif font-semibold text-ink ${big ? 'text-[28px] leading-tight' : 'text-xl'}`}>{value}</dd>
    </div>
  )
}

function ApplyButton({ applied, onApply, label, done }: { applied: boolean; onApply: () => void; label: string; done: string }) {
  return applied ? (
    <p className="anim-rise mt-4 flex items-start gap-2 rounded-xl bg-mist p-3 text-sm text-ink">
      <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-good" /> {done}
    </p>
  ) : (
    <button type="button" onClick={onApply} className="btn-primary mt-4 w-full">{label}</button>
  )
}
