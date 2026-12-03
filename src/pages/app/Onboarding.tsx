import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, Moon, Wallet, Headset, ArrowRight, Lock } from 'lucide-react'
import { useLang } from '../../i18n/LangContext'
import { onboarding as S } from '../../i18n/strings'
import { useDemo, type FinanceMode } from '../../state/DemoContext'
import { VillageShop } from '../../components/Illustrations'
import StitchLine from '../../components/StitchLine'

export default function Onboarding() {
  const { t, n, lang, setLang } = useLang()
  const { mode, setMode, agent, setAgent } = useDemo()
  const [step, setStep] = useState(0)
  const nav = useNavigate()

  return (
    <div className="flex min-h-full flex-col px-5 py-6">
      <div className="flex items-center gap-2" aria-label={`${t(S.step)} ${step + 1} / 3`}>
        {[0, 1, 2].map((i) => (
          <span key={i} className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${i <= step ? 'bg-blue-700' : 'bg-mist'}`} />
        ))}
      </div>

      {step === 0 && (
        <div className="anim-rise mt-8 flex flex-1 flex-col">
          <VillageShop className="mx-auto w-44" />
          <h1 className="mt-6 text-3xl font-semibold text-ink">{t(S.welcome)}</h1>
          <p className="mt-2 text-lg text-slate">{t(S.welcomeSub)}</p>
          <h2 className="mt-8 text-lg font-semibold text-ink">{t(S.chooseLang)}</h2>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {(['bn', 'en'] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`rounded-[14px] border-2 px-4 py-5 text-xl font-semibold transition-colors duration-300 ${
                  lang === l ? 'border-blue-700 bg-mist text-ink' : 'border-mist text-slate'
                }`}
              >
                {l === 'bn' ? 'বাংলা' : 'English'}
              </button>
            ))}
          </div>
          <div className="mt-6 space-y-4">
            <label className="block">
              <span className="text-base font-medium text-ink">{t(S.phone)}</span>
              <input inputMode="tel" defaultValue={n('01712 345482')} className="mt-1.5 w-full rounded-xl border border-blue-300 px-4 py-3.5 text-lg text-ink outline-none focus:border-blue-700" />
            </label>
            <label className="block">
              <span className="text-base font-medium text-ink">{t(S.nid)}</span>
              <input inputMode="numeric" defaultValue={n('1990 2617 4483')} className="mt-1.5 w-full rounded-xl border border-blue-300 px-4 py-3.5 text-lg text-ink outline-none focus:border-blue-700" />
            </label>
            <p className="flex items-center gap-1.5 text-sm text-slate">
              <Lock size={14} /> {t(S.fakeNote)}
            </p>
          </div>
          <div className="flex-1" />
          <button type="button" onClick={() => setStep(1)} className="btn-primary mt-8 w-full py-4 text-lg">
            {t(S.sendOtp)} <ArrowRight size={20} />
          </button>
        </div>
      )}

      {step === 1 && (
        <div className="anim-rise mt-8 flex flex-1 flex-col">
          <h1 className="text-2xl font-semibold text-ink">{t(S.financeTitle)}</h1>
          <div className="mt-5 space-y-4">
            <ModeCard current={mode} value="normal" onPick={setMode} icon={<Wallet size={24} strokeWidth={1.6} />} title={t(S.normal)} body={t(S.normalExp)} />
            <ModeCard current={mode} value="shariah" onPick={setMode} icon={<Moon size={24} strokeWidth={1.6} />} title={t(S.shariah)} body={t(S.shariahExp)} />
          </div>
          <div className="flex-1" />
          <button type="button" onClick={() => setStep(2)} className="btn-primary mt-8 w-full py-4 text-lg">
            {t(S.next)} <ArrowRight size={20} />
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="anim-rise mt-8 flex flex-1 flex-col">
          <Headset size={40} strokeWidth={1.4} className="text-blue-700" />
          <button
            type="button"
            role="switch"
            aria-checked={agent}
            onClick={() => setAgent(!agent)}
            className="mt-4 flex w-full items-center justify-between gap-4 rounded-[14px] bg-mist p-4 text-left"
          >
            <span className="text-lg font-semibold text-ink">{t(S.agentTitle)}</span>
            <span className={`relative h-8 w-14 shrink-0 rounded-full transition-colors duration-300 ${agent ? 'bg-blue-700' : 'bg-blue-300'}`}>
              <span className={`absolute top-1 h-6 w-6 rounded-full bg-white transition-all duration-300 ${agent ? 'left-7' : 'left-1'}`} />
            </span>
          </button>
          <p className="mt-3 text-base leading-relaxed text-slate">{t(S.agentExp)}</p>
          <StitchLine className="my-6" />
          <div className="flex-1" />
          <button type="button" onClick={() => nav('/app/home')} className="btn-primary mt-8 w-full py-4 text-lg">
            {t(S.finish)} <ArrowRight size={20} />
          </button>
        </div>
      )}
    </div>
  )
}

function ModeCard({
  current, value, onPick, icon, title, body,
}: { current: FinanceMode; value: FinanceMode; onPick: (m: FinanceMode) => void; icon: React.ReactNode; title: string; body: string }) {
  const on = current === value
  return (
    <button
      type="button"
      onClick={() => onPick(value)}
      aria-pressed={on}
      className={`relative w-full rounded-[14px] border-2 p-4 text-left transition-colors duration-300 ${on ? 'border-blue-700 bg-mist' : 'border-mist bg-white'}`}
    >
      <div className="flex items-center gap-3">
        <span className="text-blue-700">{icon}</span>
        <span className="text-lg font-semibold text-ink">{title}</span>
        {on && <Check size={20} className="ml-auto text-blue-700" />}
      </div>
      <p className="mt-2 text-base leading-relaxed text-slate">{body}</p>
    </button>
  )
}
