import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, SearchCheck, Zap, PiggyBank, UserCheck, CheckCircle2, Plus, Send, Users } from 'lucide-react'
import { useLang } from '../../i18n/LangContext'
import { secondLook as S, app as A } from '../../i18n/strings'
import StitchCard from '../../components/StitchCard'
import { StatusPill } from '../../components/TrustBadge'
import { Rickshaw } from '../../components/Illustrations'

const proofs = [
  { id: 'elec', icon: Zap, label: S.proofElec },
  { id: 'sav', icon: PiggyBank, label: S.proofSavings },
  { id: 'vouch', icon: UserCheck, label: S.proofVouch },
]

export default function SecondLook() {
  const { t } = useLang()
  const [added, setAdded] = useState<Record<string, boolean>>({})
  const [sent, setSent] = useState(false)
  const any = Object.values(added).some(Boolean)

  return (
    <div className="space-y-5 px-4 py-5">
      <Link to="/app/home" className="inline-flex items-center gap-1 text-sm text-blue-700">
        <ArrowLeft size={16} /> {t(A.back)}
      </Link>
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-ink">{t(S.title)}</h1>
          <p className="text-sm text-slate">{t(S.example)}</p>
        </div>
        <Rickshaw className="w-24 shrink-0" />
      </div>

      {sent ? (
        <StitchCard stitch="good" className="anim-rise p-6 text-center">
          <Users size={40} strokeWidth={1.4} className="mx-auto text-blue-700" />
          <h2 className="mt-3 text-xl font-semibold text-ink">{t(S.sent)}</h2>
          <p className="mt-2 text-base text-slate">{t(S.sentSub)}</p>
          <div className="mt-4">
            <StatusPill tone="caution">{t(S.sent)}</StatusPill>
          </div>
          <button type="button" onClick={() => { setSent(false); setAdded({}) }} className="mt-5 text-sm font-medium text-blue-500">
            {t(S.restart)}
          </button>
        </StitchCard>
      ) : (
        <>
          <StitchCard stitch="caution" className="p-5">
            <div className="flex gap-3">
              <SearchCheck size={26} strokeWidth={1.6} className="mt-0.5 shrink-0 text-caution" />
              <div>
                <h2 className="text-lg font-semibold leading-snug text-ink">{t(S.flagged)}</h2>
                <p className="mt-1.5 text-base leading-relaxed text-slate">{t(S.flaggedSub)}</p>
              </div>
            </div>
          </StitchCard>

          <section>
            <h2 className="text-lg font-semibold text-ink">{t(S.addTitle)}</h2>
            <ul className="mt-3 space-y-3">
              {proofs.map(({ id, icon: Icon, label }) => (
                <li key={id} className="flex items-center gap-3 rounded-[14px] border border-mist p-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-mist text-blue-700">
                    <Icon size={22} strokeWidth={1.6} />
                  </span>
                  <span className="flex-1 text-base font-medium text-ink">{t(label)}</span>
                  {added[id] ? (
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700">
                      <CheckCircle2 size={18} className="text-good" /> {t(S.added)}
                    </span>
                  ) : (
                    <button type="button" onClick={() => setAdded((p) => ({ ...p, [id]: true }))} className="inline-flex items-center gap-1 rounded-lg border border-dashed border-blue-500 px-3 py-1.5 text-sm font-semibold text-blue-700">
                      <Plus size={15} /> {t(S.add)}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <button type="button" disabled={!any} onClick={() => setSent(true)} className="btn-primary w-full py-4 text-lg disabled:cursor-not-allowed disabled:opacity-50">
            <Send size={20} /> {t(S.send)}
          </button>
        </>
      )}
    </div>
  )
}
