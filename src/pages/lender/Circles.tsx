import { useState } from 'react'
import { Users, Flame, PiggyBank, ShieldAlert, Repeat } from 'lucide-react'
import { useLang } from '../../i18n/LangContext'
import { lender as S } from '../../i18n/strings'
import { lenderCircles } from '../../data/lender'
import StitchCard from '../../components/StitchCard'
import { StatusPill } from '../../components/TrustBadge'
import PageTitle from '../../components/PageTitle'

export default function Circles() {
  const { t, n, tk } = useLang()
  const [opened, setOpened] = useState(false)
  return (
    <div>
      <PageTitle title={t(S.navCircles)} sub={t(S.circlesSub)} />
      <div className="grid gap-5 md:grid-cols-2">
        {lenderCircles.map((c) => (
          <StitchCard key={c.id} stitch={c.health.tone === 'good' ? 'blue-300' : c.health.tone === 'risk' ? 'risk' : 'caution'} className="p-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h2 className="text-xl font-semibold text-ink">{t(c.name)}</h2>
                <p className="flex items-center gap-1 text-sm text-slate">
                  <Users size={14} /> {n(c.members)} {t(S.members)} · {t(c.village)}
                </p>
              </div>
              <StatusPill tone={c.health.tone}>{t(c.health.label)}</StatusPill>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-mist p-3">
                <div className="flex items-center gap-1 text-xs text-slate"><Flame size={13} className="text-blue-700" /> {t(S.streak)}</div>
                <div className="font-serif text-2xl font-semibold text-ink">{n(c.streak)}</div>
              </div>
              <div className="rounded-xl bg-mist p-3">
                <div className="flex items-center gap-1 text-xs text-slate"><PiggyBank size={13} className="text-blue-700" /> {t(S.fund)}</div>
                <div className="font-serif text-2xl font-semibold text-ink">{tk(c.fund)}</div>
              </div>
            </div>
            <p className="mt-3 flex items-start gap-2 text-sm text-ink">
              {c.suspicious ? <Repeat size={16} className="mt-0.5 shrink-0 text-risk" /> : null}
              {t(c.note)}
            </p>
            {c.suspicious && (
              <div className="mt-4">
                {/* the "same money going round" pattern, as a tiny static diagram */}
                <svg viewBox="0 0 240 70" className="h-16 w-full max-w-xs" role="img" aria-label="Money loops between members">
                  {[30, 90, 150, 210].map((x) => (
                    <circle key={x} cx={x} cy="35" r="12" fill="var(--color-mist)" stroke="var(--color-blue-700)" strokeWidth="1.4" />
                  ))}
                  <path d="M42 30 Q60 10 78 30 M102 30 Q120 10 138 30 M162 30 Q180 10 198 30 M198 42 Q120 75 42 42" fill="none" stroke="var(--color-risk)" strokeWidth="1.5" strokeDasharray="4 3" />
                </svg>
                {opened ? (
                  <p className="anim-rise mt-2 text-sm font-medium text-ink">{t(S.investigating)}</p>
                ) : (
                  <button type="button" onClick={() => setOpened(true)} className="btn-ghost mt-2 py-2 text-sm">
                    <ShieldAlert size={16} /> {t(S.investigate)}
                  </button>
                )}
              </div>
            )}
          </StitchCard>
        ))}
      </div>
    </div>
  )
}
