import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Wallet, Zap, Smartphone, PiggyBank, Flame, Wifi, GraduationCap, CheckCircle2, Plus, TrendingUp, ShieldCheck } from 'lucide-react'
import { useLang } from '../../i18n/LangContext'
import { link as S, app as A } from '../../i18n/strings'
import { linkSources, type LinkSource } from '../../data/links'
import StitchCard from '../../components/StitchCard'

const icons: Record<LinkSource['icon'], typeof Wallet> = {
  wallet: Wallet, zap: Zap, smartphone: Smartphone, piggy: PiggyBank, flame: Flame, wifi: Wifi, school: GraduationCap,
}

export default function LinkData() {
  const { t } = useLang()
  const [added, setAdded] = useState<Record<string, boolean>>({})
  return (
    <div className="space-y-4 px-4 py-5">
      <Link to="/app/passport" className="inline-flex items-center gap-1 text-sm text-blue-700">
        <ArrowLeft size={16} /> {t(A.back)}
      </Link>
      <div>
        <h1 className="text-2xl font-semibold text-ink">{t(S.title)}</h1>
        <p className="text-slate">{t(S.sub)}</p>
      </div>

      <StitchCard tone="mist" stitch="blue-500" className="p-4">
        <div className="flex gap-3">
          <TrendingUp size={24} strokeWidth={1.6} className="mt-0.5 shrink-0 text-blue-700" />
          <p className="text-lg font-semibold leading-snug text-ink">{t(S.banner)}</p>
        </div>
      </StitchCard>

      <ul className="grid grid-cols-2 gap-3">
        {linkSources.map((src) => {
          const Icon = icons[src.icon]
          const on = src.linked || added[src.id]
          return (
            <li key={src.id} className={`flex flex-col rounded-[14px] p-3.5 ${on ? 'bg-white ring-1 ring-blue-300' : 'bg-white ring-1 ring-mist'}`}>
              <div className="flex items-center justify-between">
                <span className={`grid h-10 w-10 place-items-center rounded-full ${on ? 'bg-mist text-blue-700' : 'bg-mist text-slate'}`}>
                  <Icon size={20} strokeWidth={1.6} />
                </span>
                {on && <CheckCircle2 size={18} className="text-good" aria-hidden />}
              </div>
              <div className="mt-2 font-semibold leading-tight text-ink">{t(src.name)}</div>
              <div className="mt-0.5 flex-1 text-sm text-slate">{added[src.id] ? t(S.addedMock) : t(src.detail)}</div>
              {on ? (
                <span className="mt-2 text-sm font-semibold text-blue-700">{t(S.linked)}</span>
              ) : (
                <button
                  type="button"
                  onClick={() => setAdded((p) => ({ ...p, [src.id]: true }))}
                  className="mt-2 inline-flex items-center justify-center gap-1 rounded-lg border border-dashed border-blue-500 py-1.5 text-sm font-semibold text-blue-700 hover:bg-mist"
                >
                  <Plus size={15} /> {t(S.add)}
                </button>
              )}
            </li>
          )
        })}
      </ul>
      <p className="flex items-start gap-2 text-sm text-slate">
        <ShieldCheck size={16} className="mt-0.5 shrink-0 text-blue-700" /> {t(S.consent)}
      </p>
    </div>
  )
}
