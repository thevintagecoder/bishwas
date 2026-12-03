import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, BadgeCheck, Check, UserSearch, X, Undo2, ThumbsUp, ArrowUpRight, AlertTriangle, BookOpenText, Smartphone, Zap } from 'lucide-react'
import { useLang } from '../../i18n/LangContext'
import { lender as S } from '../../i18n/strings'
import { applicants } from '../../data/applicants'
import { useDemo } from '../../state/DemoContext'
import ScoreGauge from '../../components/ScoreGauge'
import StitchCard from '../../components/StitchCard'
import { StatusPill, type Tone } from '../../components/TrustBadge'

const crossIcons = [BookOpenText, Smartphone, Zap]

export default function ApplicantDetail() {
  const { id } = useParams()
  const { t, n, tk } = useLang()
  const { decisions, setDecision } = useDemo()
  const a = applicants.find((x) => x.id === id)
  if (!a) return <Navigate to="/lender/applicants" replace />
  const decision = decisions[a.id] ?? (a.preset === 'review' ? 'review' : 'pending')
  const stitch = a.flags.some((f) => f.tone === 'risk') ? 'risk' : a.flags.length ? 'caution' : 'blue-300'

  return (
    <div>
      <Link to="/lender/applicants" className="inline-flex items-center gap-1 text-sm text-blue-700 hover:underline">
        <ArrowLeft size={16} /> {t(S.navApplicants)}
      </Link>

      <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-ink">{t(a.name)}</h1>
          <p className="text-slate">
            {t(a.business)} · {t(a.area)} · {t(S.requested)} <b className="text-ink">{tk(a.requested)}</b>
          </p>
        </div>
        {a.passportValid && (
          <StatusPill tone="good" icon={<BadgeCheck size={15} />} className="px-3 py-1.5 text-sm">
            {t(S.verifiedPassport)}
          </StatusPill>
        )}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[340px_1fr]">
        {/* left: score + trust */}
        <div className="space-y-6">
          <StitchCard stitch={stitch} className="p-6 text-center">
            <ScoreGauge scoreLabel={n(a.score)} maxLabel={n(900)} caption={t(a.band)} fill={a.fill} size={190} />
            <div className="mt-3">
              <StatusPill tone={a.status.tone}>{t(a.status.label)}</StatusPill>
            </div>
          </StitchCard>

          <section className="rounded-[14px] border border-mist p-5">
            <h2 className="text-lg font-semibold text-ink">{t(S.trust)}</h2>
            <div className="mt-4 space-y-3">
              {(
                [
                  ['high', S.high, a.trust.high, 'good'],
                  ['medium', S.medium, a.trust.medium, 'caution'],
                  ['low', S.low, a.trust.low, 'risk'],
                ] as const
              ).map(([k, label, v, tone]) => (
                <div key={k}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="text-ink">{t(label)}</span>
                    <span className="font-semibold tabular-nums text-ink">{n(v)}%</span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-mist">
                    <div className="h-full rounded-full" style={{ width: `${v}%`, background: `var(--color-${tone})` }} />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-slate">
              {t(S.coverage)}: <b className="text-ink">{n(a.coverage)}%</b>
            </p>
          </section>
        </div>

        {/* right */}
        <div className="space-y-6">
          <section className="rounded-[14px] border border-mist p-5">
            <h2 className="text-lg font-semibold text-ink">{t(S.reasons)}</h2>
            <ul className="mt-3 space-y-3">
              {a.reasons.map((r, i) => (
                <li key={i} className="flex gap-3">
                  <ReasonIcon tone={r.tone} />
                  <div>
                    <p className="text-base text-ink" lang="bn" style={{ fontFamily: 'var(--font-bn)' }}>{r.bn}</p>
                    <p className="text-sm text-slate" lang="en">{r.en}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-[14px] border border-mist p-5">
            <h2 className="text-lg font-semibold text-ink">{t(S.crossCheck)}</h2>
            <p className="text-sm text-slate">{t(S.crossCheckSub)}</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {a.crossChecks.map((c, i) => {
                const Icon = crossIcons[i]
                return (
                  <div key={i} className={`rounded-xl p-4 ${i % 2 ? 'bg-mist' : 'bg-white ring-1 ring-mist'}`}>
                    <div className="flex items-center gap-2 text-sm text-slate">
                      <Icon size={16} className="text-blue-700" /> {t(c.source)}
                    </div>
                    <div className="mt-1 font-serif text-xl font-semibold text-ink">{t(c.value)}</div>
                    <div className="mt-2">
                      <StatusPill tone={c.tone}>{t(c.verdict)}</StatusPill>
                    </div>
                  </div>
                )
              })}
            </div>
          </section>

          <section className="rounded-[14px] border border-mist p-5">
            <h2 className="text-lg font-semibold text-ink">{t(S.flagList)}</h2>
            {a.flags.length === 0 ? (
              <p className="mt-2 flex items-center gap-2 text-ink">
                <Check size={18} className="text-good" /> {t(S.noFlags)}
              </p>
            ) : (
              <ul className="mt-3 space-y-3">
                {a.flags.map((f, i) => (
                  <li key={i} className="rounded-xl p-4" style={{ background: `color-mix(in srgb, var(--color-${f.tone}) 8%, white)`, boxShadow: `inset 3px 0 0 var(--color-${f.tone})` }}>
                    <div className="flex items-center gap-2 font-semibold text-ink">
                      <AlertTriangle size={17} style={{ color: `var(--color-${f.tone})` }} /> {t(f.title)}
                    </div>
                    <p className="mt-1 text-sm text-ink">{t(f.detail)}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {a.timeline && (
            <section className="rounded-[14px] border border-mist p-5">
              <h2 className="text-lg font-semibold text-ink">{t(S.history)}</h2>
              <ol className="relative mt-4 ml-2 space-y-4 border-l-[1.5px] border-dashed border-blue-300 pl-5">
                {a.timeline.map((s, i) => (
                  <li key={i} className="relative">
                    <span className="absolute top-1.5 -left-[27px] h-3 w-3 rounded-full ring-2 ring-white" style={{ background: `var(--color-${s.tone})` }} />
                    <div className="text-xs text-slate">{t(s.when)}</div>
                    <div className="text-ink">{t(s.text)}</div>
                  </li>
                ))}
              </ol>
            </section>
          )}

          <section className="rounded-[14px] bg-mist p-5">
            {decision === 'pending' ? (
              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={() => setDecision(a.id, 'approved')} className="btn-primary">
                  <Check size={18} /> {t(S.approve)}
                </button>
                <button type="button" onClick={() => setDecision(a.id, 'review')} className="btn-ghost">
                  <UserSearch size={18} /> {t(S.review)}
                </button>
                <button type="button" onClick={() => setDecision(a.id, 'declined')} className="btn-ghost">
                  <X size={18} /> {t(S.decline)}
                </button>
              </div>
            ) : (
              <div className="anim-rise flex flex-wrap items-center justify-between gap-3">
                <StatusPill
                  tone={decision === 'approved' ? 'good' : decision === 'review' ? 'caution' : 'risk'}
                  className="px-3 py-1.5 text-sm"
                >
                  {decision === 'approved' ? t(S.approved) : decision === 'review' ? t(S.inReview) : t(S.declined)}
                </StatusPill>
                <button type="button" onClick={() => setDecision(a.id, 'pending')} className="inline-flex items-center gap-1 text-sm font-medium text-blue-700">
                  <Undo2 size={15} /> {t(S.reset)}
                </button>
              </div>
            )}
            <p className="mt-3 text-xs text-slate">{t(S.decisionNote)}</p>
          </section>
        </div>
      </div>
    </div>
  )
}

function ReasonIcon({ tone }: { tone: Tone }) {
  const Icon = tone === 'good' ? ThumbsUp : tone === 'risk' ? AlertTriangle : ArrowUpRight
  return (
    <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full" style={{ background: `color-mix(in srgb, var(--color-${tone === 'neutral' ? 'blue-500' : tone}) 12%, white)`, color: `var(--color-${tone === 'neutral' ? 'blue-700' : tone})` }}>
      <Icon size={16} strokeWidth={1.8} />
    </span>
  )
}
