import { useState } from 'react'
import { TrendingDown, CalendarClock, MapPin, PhoneCall, Check } from 'lucide-react'
import { useLang } from '../../i18n/LangContext'
import { lender as S } from '../../i18n/strings'
import { warnings } from '../../data/lender'
import { StatusPill } from '../../components/TrustBadge'
import PageTitle from '../../components/PageTitle'

export default function Warnings() {
  const { t, n } = useLang()
  const [done, setDone] = useState<Record<string, boolean>>({})
  return (
    <div>
      <PageTitle title={t(S.navWarnings)} sub={t(S.warningsSub)} />
      <ul className="overflow-hidden rounded-[14px] border border-mist">
        {warnings.map((w, i) => {
          const Icon = w.action.en.startsWith('Field') ? MapPin : w.action.en.startsWith('Phone') ? PhoneCall : CalendarClock
          return (
            <li key={w.id} className={`grid gap-4 border-b border-mist p-5 last:border-0 md:grid-cols-[1.2fr_auto_1.6fr_auto] md:items-center ${i % 2 ? 'bg-mist/50' : 'bg-white'}`}>
              <div>
                <div className="font-semibold text-ink">{t(w.name)}</div>
                <div className="text-sm text-slate">{t(w.area)}</div>
              </div>
              <div>
                <StatusPill tone={w.tone} icon={<TrendingDown size={14} />}>
                  {t(S.salesDrop)} {n(w.drop)} · {t(w.weeks)}
                </StatusPill>
              </div>
              <p className="text-sm text-ink">{t(w.detail)}</p>
              <div>
                {done[w.id] ? (
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                    <Check size={16} className="text-good" /> {t(w.action)} · {t(S.done)}
                  </span>
                ) : (
                  <button type="button" onClick={() => setDone((p) => ({ ...p, [w.id]: true }))} className="btn-ghost w-full py-2 text-sm md:w-auto">
                    <Icon size={16} /> {t(w.action)}
                  </button>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
