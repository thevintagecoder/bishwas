import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Mic, MessageSquareText, CheckCircle2, Send, Sparkles } from 'lucide-react'
import { useLang, toBnDigits, group } from '../../i18n/LangContext'
import { khata as S } from '../../i18n/strings'
import { khataEntries, khataSummary, voiceDemo, bakiSms, type KhataEntry } from '../../data/khata'
import TrustBadge from '../../components/TrustBadge'
import Modal from '../../components/Modal'

export default function Khata() {
  const { t, lang } = useLang()
  const [params] = useSearchParams()
  const [digits, setDigits] = useState<'bn' | 'en'>(lang)
  const [voiceOpen, setVoiceOpen] = useState(params.get('voice') === '1')
  const [voiceAdded, setVoiceAdded] = useState(false)
  const [smsSent, setSmsSent] = useState(false)

  useEffect(() => setDigits(lang), [lang])
  useEffect(() => {
    if (params.get('voice') === '1') setVoiceOpen(true)
  }, [params])

  const num = (v: number | string) => (digits === 'bn' ? toBnDigits(typeof v === 'number' ? group(v) : v) : typeof v === 'number' ? group(v) : v)
  const tk = (v: number) => '৳' + num(v)
  const trustLabel = (e: KhataEntry) =>
    `${e.trust === 'high' ? t(S.trustHigh) : e.trust === 'medium' ? t(S.trustMedium) : t(S.trustLow)} · ${t(e.trustNote)}`

  return (
    <div className="min-h-full pb-28">
      {/* page header */}
      <div className="px-4 pt-5 pb-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold text-ink">{t(S.title)}</h1>
            <p className="text-sm text-slate">{t(khataSummary.dateLabel)}</p>
          </div>
          <div role="group" aria-label={t(S.digits)} className="inline-flex rounded-full bg-mist p-0.5 text-sm">
            {(['bn', 'en'] as const).map((d) => (
              <button
                key={d}
                type="button"
                aria-pressed={digits === d}
                onClick={() => setDigits(d)}
                className={`rounded-full px-3 py-1 font-semibold ${digits === d ? 'bg-white text-blue-700 shadow-sm' : 'text-slate'}`}
              >
                {d === 'bn' ? '১২৩' : '123'}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 rounded-[14px] bg-mist p-3 text-center">
          <Stat label={t(S.sale)} value={tk(khataSummary.sales)} />
          <Stat label={t(S.baki)} value={tk(khataSummary.baki)} />
          <Stat label={t(S.total)} value={tk(khataSummary.total)} strong />
        </div>
      </div>

      {/* ledger page */}
      <div className="relative mx-4 overflow-hidden rounded-[14px] border border-mist bg-white">
        <svg className="absolute inset-y-0 left-12 h-full w-2" aria-hidden preserveAspectRatio="none" viewBox="0 0 2 100">
          <line x1="1" y1="0" x2="1" y2="100" stroke="var(--color-blue-300)" strokeWidth="1.5" strokeDasharray="4 3" vectorEffect="non-scaling-stroke" />
        </svg>
        <ul className="ledger-lines">
          {voiceAdded && (
            <Row time={num('13:42')} item={t(voiceDemo.parsed.item)} amount={tk(voiceDemo.parsed.amount)} type={t(S.sale)} highlight>
              <TrustBadge level="medium" label={`${t(S.trustMedium)} · ${lang === 'bn' ? 'ভয়েস এন্ট্রি' : 'Voice entry'}`} />
            </Row>
          )}
          {khataEntries.map((e) => (
            <Row key={e.id} time={num(e.time)} item={t(e.item)} amount={tk(e.amount)} type={e.type === 'baki' ? t(S.baki) : t(S.sale)} baki={e.type === 'baki'}>
              <TrustBadge level={e.trust} label={trustLabel(e)} />
              {e.customer && (
                <div className="mt-1.5 text-sm text-slate">
                  {t(S.customer)}: <span className="text-ink">{t(e.customer)}</span>
                </div>
              )}
              {e.smsConfirmed && (
                <div className="mt-1.5 flex items-start gap-1.5 rounded-lg bg-mist px-2.5 py-1.5 text-sm text-ink">
                  <MessageSquareText size={16} className="mt-0.5 shrink-0 text-blue-700" />
                  {t(bakiSms.message)}
                </div>
              )}
              {e.type === 'baki' && !e.smsConfirmed && (
                smsSent ? (
                  <div className="mt-1.5 flex items-center gap-1.5 text-sm text-slate">
                    <Send size={14} className="text-blue-700" /> {t(S.smsSent)}
                  </div>
                ) : (
                  <button type="button" onClick={() => setSmsSent(true)} className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-blue-500">
                    <MessageSquareText size={16} /> {t(S.sendSms)}
                  </button>
                )
              )}
            </Row>
          ))}
        </ul>
      </div>

      {/* big microphone */}
      <div className="sticky bottom-0 mt-4 flex justify-center bg-gradient-to-t from-white via-white to-transparent pt-6 pb-4">
        <button
          type="button"
          onClick={() => setVoiceOpen(true)}
          className="flex items-center gap-3 rounded-full bg-blue-700 py-3 pr-6 pl-3 text-lg font-semibold text-white shadow-[var(--shadow-booklet)] hover:bg-ink"
        >
          <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-blue-700">
            <Mic size={28} strokeWidth={1.8} />
          </span>
          {t(S.speak)}
        </button>
      </div>

      <VoiceModal
        open={voiceOpen}
        onClose={() => setVoiceOpen(false)}
        onAdd={() => {
          setVoiceAdded(true)
          setVoiceOpen(false)
        }}
        added={voiceAdded}
        tk={tk}
      />
    </div>
  )
}

function Stat({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div>
      <div className="text-xs text-slate">{label}</div>
      <div className={`font-serif font-semibold text-ink ${strong ? 'text-2xl' : 'text-xl'}`}>{value}</div>
    </div>
  )
}

function Row({
  time, item, amount, type, children, baki, highlight,
}: { time: string; item: string; amount: string; type: string; children: React.ReactNode; baki?: boolean; highlight?: boolean }) {
  return (
    <li className={`grid grid-cols-[3rem_1fr_auto] gap-x-3 border-b border-mist py-3 pr-3 ${highlight ? 'anim-rise bg-mist/60' : ''}`}>
      <span className="pt-0.5 pl-2 text-xs text-slate tabular-nums">{time}</span>
      <div className="min-w-0 pl-1">
        <div className="text-base font-medium text-ink">{item}</div>
        <div className="mt-1">{children}</div>
      </div>
      <div className="text-right">
        <div className="font-serif text-xl font-semibold text-ink">{amount}</div>
        <div className={`text-xs font-medium ${baki ? 'text-blue-500' : 'text-slate'}`}>{type}</div>
      </div>
    </li>
  )
}

function VoiceModal({
  open, onClose, onAdd, added, tk,
}: { open: boolean; onClose: () => void; onAdd: () => void; added: boolean; tk: (v: number) => string }) {
  const { t, lang } = useLang()
  const [stage, setStage] = useState(0)
  useEffect(() => {
    if (!open) return
    setStage(0)
    const a = setTimeout(() => setStage(1), 1300)
    const b = setTimeout(() => setStage(2), 2600)
    return () => {
      clearTimeout(a)
      clearTimeout(b)
    }
  }, [open])

  return (
    <Modal open={open} onClose={onClose} title={t(S.voiceTitle)} contained>
      <div className="space-y-4">
        <div className="flex items-center gap-3 rounded-[14px] bg-mist p-4">
          <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full ${stage === 0 ? 'bg-blue-700 text-white' : 'bg-white text-blue-700'}`}>
            <Mic size={22} />
          </span>
          {stage === 0 ? (
            <div className="flex items-center gap-1" aria-label={t(S.listening)}>
              {[10, 22, 14, 28, 18, 24, 12, 20, 9].map((h, i) => (
                <span key={i} className="anim-stitch w-1.5 rounded-full bg-blue-500" style={{ height: h, animationDelay: `${i * 90}ms` }} />
              ))}
              <span className="ml-2 text-sm text-slate">{t(S.listening)}</span>
            </div>
          ) : (
            <div className="anim-rise">
              <div className="text-xs text-slate">{t(S.heard)}</div>
              <div className="text-lg font-medium text-ink" lang="bn" style={{ fontFamily: 'var(--font-bn)' }}>“{voiceDemo.spoken}”</div>
              {lang === 'en' && <div className="text-sm text-slate">{voiceDemo.spokenEn}</div>}
            </div>
          )}
        </div>

        {stage >= 2 && (
          <div className="anim-rise">
            <div className="mb-2 flex items-center gap-1.5 text-sm font-medium text-blue-700">
              <Sparkles size={16} /> {t(S.understood)}
            </div>
            <div className="relative rounded-[14px] border-[1.5px] border-dashed border-blue-500 p-4">
              <dl className="grid grid-cols-3 gap-2 text-center">
                <div>
                  <dt className="text-xs text-slate">{t(S.item)}</dt>
                  <dd className="text-xl font-semibold text-ink">{t(voiceDemo.parsed.item)}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate">{t(S.amount)}</dt>
                  <dd className="font-serif text-2xl font-semibold text-ink">{tk(voiceDemo.parsed.amount)}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate">{t(S.type)}</dt>
                  <dd className="text-xl font-semibold text-ink">{t(voiceDemo.parsed.type)}</dd>
                </div>
              </dl>
            </div>
            <div className="mt-4 flex gap-3">
              <button type="button" onClick={onClose} className="btn-ghost flex-1">{t(S.edit)}</button>
              <button type="button" onClick={onAdd} disabled={added} className="btn-primary flex-[2] disabled:opacity-70">
                <CheckCircle2 size={18} /> {added ? t(S.saved) : t(S.save)}
              </button>
            </div>
          </div>
        )}
        <p className="text-xs text-slate">{t(S.mockVoice)}</p>
      </div>
    </Modal>
  )
}
