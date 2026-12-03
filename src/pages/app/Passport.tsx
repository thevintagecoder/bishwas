import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ThumbsUp, ArrowUpRight, Share2, Clock, Undo2, Building2, Link2, Eye } from 'lucide-react'
import { useLang } from '../../i18n/LangContext'
import { passportS as S, app as A } from '../../i18n/strings'
import { rahima, passport, reasons, trustBreakdown, improveTips, shareTarget } from '../../data/borrower'
import CreditPassport from '../../components/CreditPassport'
import StitchCard from '../../components/StitchCard'
import TrustBadge, { trustTone } from '../../components/TrustBadge'
import Modal from '../../components/Modal'
import qrUrl from '../../assets/qr-mock.svg'

export default function Passport() {
  const { t, n, tk } = useLang()
  const [params] = useSearchParams()
  const [shareOpen, setShareOpen] = useState(params.get('share') === '1')
  const [withdrawn, setWithdrawn] = useState(false)
  useEffect(() => {
    if (params.get('share') === '1') setShareOpen(true)
  }, [params])

  return (
    <div className="space-y-6 px-4 py-5">
      <CreditPassport
        holder={t(rahima.name)}
        holderSub={t(rahima.business)}
        scoreLabel={n(passport.score)}
        maxLabel={n(passport.max)}
        bandLabel={t(passport.band)}
        fill={passport.fill}
        issuedLabel={t(A.issued)}
        issued={t(passport.issued)}
        expiresLabel={t(A.expires)}
        expires={t(passport.expires)}
        verifiedLabel={t(A.verified)}
        passportNo={passport.number}
      />

      <div className="grid grid-cols-2 gap-3 text-center">
        <div className="rounded-[14px] bg-mist p-3">
          <div className="text-xs text-slate">{t(S.limit)}</div>
          <div className="font-serif text-[32px] font-semibold leading-tight text-ink">{tk(passport.currentLimit)}</div>
        </div>
        <div className="rounded-[14px] bg-mist p-3">
          <div className="text-xs text-slate">&nbsp;</div>
          <div className="font-serif text-[32px] font-semibold leading-tight text-ink">{n(passport.monthsOfRecords)}</div>
          <div className="text-xs text-slate">{t(S.months)}</div>
        </div>
      </div>

      <button type="button" onClick={() => { setShareOpen(true); setWithdrawn(false) }} className="btn-primary w-full py-4 text-lg">
        <Share2 size={20} /> {t(S.share)}
      </button>

      <section>
        <h2 className="text-xl font-semibold text-ink">{t(S.why)}</h2>
        <ul className="mt-3 space-y-3">
          {reasons.map((r, i) => (
            <li key={i} className="flex gap-3 rounded-[14px] border border-mist p-4">
              <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${r.tone === 'good' ? 'bg-mist text-blue-700' : 'border border-dashed border-blue-500 bg-white text-blue-700'}`}>
                {r.tone === 'good' ? <ThumbsUp size={18} strokeWidth={1.7} /> : <ArrowUpRight size={18} strokeWidth={1.7} />}
              </span>
              <p className="text-base leading-relaxed text-ink">{t(r.text)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-ink">{t(S.breakdown)}</h2>
        <div className="mt-3 flex h-4 overflow-hidden rounded-full" role="img" aria-label={trustBreakdown.map((b) => `${t(b.label)} ${b.pct}%`).join(', ')}>
          {trustBreakdown.map((b) => (
            <span key={b.level} style={{ width: `${b.pct}%`, background: `var(--color-${trustTone[b.level]})` }} />
          ))}
        </div>
        <ul className="mt-3 space-y-2.5">
          {trustBreakdown.map((b) => (
            <li key={b.level} className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <TrustBadge level={b.level} label={t(b.label)} />
                <div className="mt-1 text-sm text-slate">{t(b.note)}</div>
              </div>
              <span className="font-serif text-2xl font-semibold text-ink">{n(b.pct)}%</span>
            </li>
          ))}
        </ul>
      </section>

      <StitchCard className="p-5">
        <h2 className="text-xl font-semibold text-ink">{t(S.improve)}</h2>
        <ol className="mt-3 space-y-3">
          {improveTips.map((tip, i) => (
            <li key={i} className="flex gap-3">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-blue-700 text-sm font-semibold text-white">{n(i + 1)}</span>
              <p className="text-base leading-relaxed text-ink">
                {t(tip.text)} <span className="text-blue-700">→</span> <b className="font-semibold text-blue-700">{t(tip.result)}</b>
              </p>
            </li>
          ))}
        </ol>
        <Link to="/app/link" className="mt-4 inline-flex items-center gap-1.5 font-medium text-blue-500">
          <Link2 size={16} /> {t(S.addProof)}
        </Link>
      </StitchCard>

      <Modal open={shareOpen} onClose={() => setShareOpen(false)} title={t(S.shareTitle)} contained>
        {withdrawn ? (
          <div className="py-6 text-center">
            <Undo2 size={36} className="mx-auto text-blue-700" />
            <p className="mt-3 text-lg text-ink">{t(S.withdrawn)}</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="rounded-[14px] bg-mist p-3">
              <div className="text-xs text-slate">{t(S.shareWith)}</div>
              <div className="flex items-center gap-2 font-semibold text-ink">
                <Building2 size={18} className="shrink-0 text-blue-700" /> {t(shareTarget.lender)}
              </div>
            </div>
            <figure className="mx-auto w-56">
              <div className="rounded-[14px] border-[1.5px] border-dashed border-blue-500 p-3">
                <img src={qrUrl} alt={t(S.mockQr)} className="w-full" />
              </div>
              <figcaption className="mt-2 text-center text-xs text-slate">
                {t(S.scan)} · <span className="font-mono">{shareTarget.code}</span>
                <br />
                {t(S.mockQr)}
              </figcaption>
            </figure>
            <div className="flex items-center justify-center gap-2 text-base font-semibold text-ink">
              <Clock size={18} className="text-blue-700" /> {t(shareTarget.expires)}
            </div>
            <p className="flex items-start gap-2 text-sm text-slate">
              <Eye size={16} className="mt-0.5 shrink-0 text-blue-700" /> {t(S.seesWhat)}
            </p>
            <p className="text-center text-base text-ink">{t(S.withdraw)}</p>
            <button type="button" onClick={() => setWithdrawn(true)} className="btn-ghost w-full">
              <Undo2 size={18} /> {t(S.withdrawBtn)}
            </button>
          </div>
        )}
      </Modal>
    </div>
  )
}
