import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, Plus, TrendingUp, ShieldCheck, Lock, Info } from 'lucide-react'
import { useLang } from '../../i18n/LangContext'
import { link as S, app as A } from '../../i18n/strings'
import { docTiers, rahimaDocs, docsFootnote } from '../../data/documents'
import { docIcons, TagPill } from '../../components/DocBits'
import StitchCard from '../../components/StitchCard'

export default function LinkData() {
  const { t, tk } = useLang()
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
          <p className="text-base font-semibold leading-snug text-ink">{t(S.banner)}</p>
        </div>
      </StitchCard>

      {/* Rahima's limit, typed in */}
      <div className="grid grid-cols-2 gap-3 rounded-[14px] bg-ink p-4 text-white">
        <p className="col-span-2 font-semibold leading-snug text-white">{t(docsFootnote.rule)}</p>
        <div>
          <div className="text-xs text-blue-300">{t(S.docsAllow)}</div>
          <div className="font-serif text-2xl font-semibold">{tk(rahimaDocs.ceiling)}</div>
        </div>
        <div>
          <div className="text-xs text-blue-300">{t(S.stepNow)}</div>
          <div className="font-serif text-2xl font-semibold">{tk(rahimaDocs.currentStep)}</div>
        </div>
        <p className="col-span-2 text-sm text-mist">{t(S.stepHint)}</p>
        <p className="col-span-2 flex items-center gap-1.5 border-t border-dashed border-blue-300/60 pt-2 text-sm text-mist">
          <Lock size={14} className="shrink-0" /> {t(S.nextUnlock)}: {tk(rahimaDocs.nextCeiling)}
        </p>
      </div>

      <ol className="space-y-3">
        {docTiers.map((tier, i) => {
          const linkedCount = tier.sources.filter((s) => s.state === 'linked' || added[s.id]).length
          const complete = tier.tag === 'optional' || tier.tag === 'ifAvailable' ? linkedCount > 0 : linkedCount === tier.sources.length
          return (
            <li key={tier.id} className="rounded-[14px] bg-white p-4 ring-1 ring-blue-300">
              <div className="flex items-start gap-3">
                <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-sm font-semibold ${complete ? 'bg-blue-700 text-white' : 'bg-mist text-blue-700'}`}>
                  {complete ? <CheckCircle2 size={16} /> : i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-semibold leading-tight text-ink">{t(tier.name)}</h2>
                    <TagPill tag={tier.tag} />
                  </div>
                  <p className={`mt-1 text-sm ${tier.unlocks ? 'font-semibold text-blue-700' : 'text-slate'}`}>{t(S.limit)}: {t(tier.limit)}</p>
                </div>
              </div>

              <dl className="mt-3 space-y-1.5 text-sm">
                <div><dt className="inline font-semibold text-ink">{t(S.gives)}: </dt><dd className="inline text-slate">{t(tier.gives)}</dd></div>
                <div><dt className="inline font-semibold text-ink">{t(S.howUsed)}: </dt><dd className="inline text-slate">{t(tier.howUsed)}</dd></div>
              </dl>

              <ul className="mt-3 space-y-2">
                {tier.sources.map((src) => {
                  const Icon = docIcons[src.icon]
                  const on = src.state === 'linked' || added[src.id]
                  return (
                    <li key={src.id} className="flex items-center gap-3 rounded-xl bg-mist/60 p-2.5">
                      <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white ${on ? 'text-blue-700' : 'text-slate'}`}>
                        <Icon size={18} strokeWidth={1.6} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="font-semibold leading-tight text-ink">{t(src.name)}</div>
                        <div className="text-xs text-slate">{added[src.id] ? t(S.addedMock) : t(src.detail)}</div>
                      </div>
                      {on ? (
                        src.to ? (
                          <Link to={src.to} className="shrink-0 text-sm font-semibold text-blue-700 underline-offset-2 hover:underline">{t(S.open)}</Link>
                        ) : (
                          <CheckCircle2 size={20} className="shrink-0 text-good" aria-label={t(S.linked)} />
                        )
                      ) : (
                        <button
                          type="button"
                          onClick={() => setAdded((p) => ({ ...p, [src.id]: true }))}
                          className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-dashed border-blue-500 px-2.5 py-1 text-sm font-semibold text-blue-700 hover:bg-white"
                        >
                          <Plus size={14} /> {t(S.add)}
                        </button>
                      )}
                    </li>
                  )
                })}
              </ul>
            </li>
          )
        })}
      </ol>

      <p className="flex items-start gap-2 rounded-[14px] bg-mist p-4 text-sm text-ink">
        <Info size={18} className="mt-0.5 shrink-0 text-blue-700" /> {t(docsFootnote.top)}
      </p>
      <p className="text-xs text-slate">{t(docsFootnote.pilot)}</p>
      <p className="flex items-start gap-2 text-sm text-slate">
        <ShieldCheck size={16} className="mt-0.5 shrink-0 text-blue-700" /> {t(S.consent)}
      </p>
    </div>
  )
}
