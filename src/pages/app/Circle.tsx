import { useState } from 'react'
import { HeartHandshake, Lock, PiggyBank, CheckCircle2, Wallet, Clock3, MessageCircleHeart, Undo2 } from 'lucide-react'
import { useLang } from '../../i18n/LangContext'
import { circleS as S } from '../../i18n/strings'
import { circle, circleMembers, supportCard } from '../../data/circle'
import CircleRing from '../../components/CircleRing'
import StitchCard from '../../components/StitchCard'

const optionIcons = { fund: Wallet, ext: Clock3, check: MessageCircleHeart } as const

export default function Circle() {
  const { t, n, tk } = useLang()
  const [chosen, setChosen] = useState<string | null>(null)
  const rounds = [
    { label: S.round1, ids: ['rahima', 'salma'] },
    { label: S.round2, ids: ['nasima', 'parul'] },
    { label: S.round3, ids: ['fatema'] },
  ]
  const byId = Object.fromEntries(circleMembers.map((m) => [m.id, m]))
  const chosenOpt = supportCard.options.find((o) => o.id === chosen)

  return (
    <div className="space-y-6 px-4 py-5">
      <div>
        <h1 className="text-2xl font-semibold text-ink">{t(circle.name)}</h1>
        <p className="text-sm text-slate">{t(circle.village)}</p>
      </div>

      <div>
        <CircleRing members={circleMembers} stitches={circle.streakWeeks} label={`${t(S.title)}: ${n(circle.streakWeeks)} ${t(S.streak)}`} />
        <div className="-mt-1 text-center">
          <div className="font-serif text-[40px] font-semibold leading-none text-ink">{n(circle.streakWeeks)}</div>
          <div className="text-base text-ink">{t(S.streak)}</div>
          <div className="mt-1 text-xs text-slate">{t(S.stitchNote)}</div>
        </div>
        <ul className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-xs text-slate">
          <Legend swatch={<span className="h-3.5 w-3.5 rounded-full bg-blue-700" />} label={t(S.legendReceived)} />
          <Legend swatch={<span className="h-3.5 w-3.5 rounded-full border-[1.5px] border-dashed border-blue-700 bg-white" />} label={t(S.legendNext)} />
          <Legend swatch={<span className="h-3.5 w-3.5 rounded-full border border-blue-700 bg-mist" />} label={t(S.legendWaiting)} />
          <Legend swatch={<span className="w-5 border-t-2 border-dotted border-blue-300" />} label={t(S.legendSoft)} />
        </ul>
      </div>

      {/* private support card */}
      <StitchCard tone="mist" stitch="blue-500" className="p-5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-blue-700">
          <Lock size={13} /> {t(S.private)}
        </div>
        <div className="mt-2 flex gap-3">
          <HeartHandshake size={26} strokeWidth={1.5} className="mt-0.5 shrink-0 text-blue-700" />
          <div>
            <h2 className="text-lg font-semibold leading-snug text-ink">{t(supportCard.title)}</h2>
            <p className="mt-1 text-base leading-relaxed text-slate">{t(supportCard.body)}</p>
          </div>
        </div>
        {chosenOpt ? (
          <div className="anim-rise mt-4 rounded-xl bg-white p-4">
            <p className="flex items-start gap-2 text-base text-ink">
              <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-good" /> {t(chosenOpt.done)}
            </p>
            <button type="button" onClick={() => setChosen(null)} className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-blue-500">
              <Undo2 size={14} /> {t(S.undo)}
            </button>
          </div>
        ) : (
          <div className="mt-4 grid gap-2">
            {supportCard.options.map((o) => {
              const Icon = optionIcons[o.id as keyof typeof optionIcons]
              return (
                <button key={o.id} type="button" onClick={() => setChosen(o.id)} className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-left text-base font-medium text-ink ring-1 ring-blue-300 hover:ring-blue-700">
                  <Icon size={20} strokeWidth={1.6} className="text-blue-700" /> {t(o.label)}
                </button>
              )
            })}
          </div>
        )}
        <p className="mt-4 flex items-center gap-1.5 text-sm text-slate">
          <Lock size={14} /> {t(supportCard.privacy)}
        </p>
      </StitchCard>

      {/* 2-2-1 unlock */}
      <section>
        <h2 className="text-xl font-semibold text-ink">{t(S.unlock)}</h2>
        <p className="text-sm text-slate">{t(S.unlockSub)}</p>
        <ol className="mt-3 grid grid-cols-[2fr_2fr_1fr] gap-2">
          {rounds.map((r, i) => (
            <li key={i} className={`rounded-[14px] p-3 ${i === 0 ? 'bg-blue-700 text-white' : i === 1 ? 'border-[1.5px] border-dashed border-blue-500 bg-white' : 'bg-mist'}`}>
              <div className={`text-xs font-semibold ${i === 0 ? 'text-blue-300' : 'text-slate'}`}>{t(r.label)}</div>
              <div className="mt-1 space-y-0.5">
                {r.ids.map((id) => (
                  <div key={id} className={`truncate text-sm font-medium ${i === 0 ? 'text-white' : 'text-ink'}`}>{t(byId[id].fullName)}</div>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* fund */}
      <div className="flex items-center gap-4 rounded-[14px] border border-mist p-4">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-mist text-blue-700">
          <PiggyBank size={24} strokeWidth={1.6} />
        </span>
        <div className="flex-1">
          <div className="text-sm text-slate">{t(S.fund)}</div>
          <div className="font-serif text-[32px] font-semibold leading-tight text-ink">{tk(circle.fund)}</div>
          <div className="text-sm text-slate">{t(S.fundSub)}</div>
        </div>
      </div>

      {/* members */}
      <section>
        <h2 className="text-xl font-semibold text-ink">{t(S.members)}</h2>
        <ul className="mt-3 divide-y divide-mist">
          {circleMembers.map((m) => (
            <li key={m.id} className="flex items-center gap-3 py-3">
              <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full text-base font-semibold ${m.loan === 'received' ? 'bg-blue-700 text-white' : 'bg-mist text-ink'}`} style={{ fontFamily: 'var(--font-bn)' }}>
                {m.initials}
              </span>
              <div className="min-w-0 flex-1">
                <div className="font-semibold text-ink">{t(m.fullName)}</div>
                <div className="text-sm text-slate">{t(m.role)} · {t(m.status)}</div>
              </div>
              <span className={`inline-flex items-center gap-1 text-xs font-medium ${m.vouched ? 'text-ink' : 'text-slate'}`}>
                {m.vouched ? <CheckCircle2 size={16} className="text-good" /> : <Clock3 size={16} className="text-slate" />}
                {m.vouched ? t(S.vouched) : t(S.notVouched)}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

function Legend({ swatch, label }: { swatch: React.ReactNode; label: string }) {
  return (
    <li className="inline-flex items-center gap-1.5">
      {swatch}
      {label}
    </li>
  )
}
