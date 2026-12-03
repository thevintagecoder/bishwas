import { Link } from 'react-router-dom'
import { ArrowRight, Lightbulb, Link2, SearchCheck, Users, HeartHandshake } from 'lucide-react'
import { useLang } from '../../i18n/LangContext'
import { home as S, app as A } from '../../i18n/strings'
import { rahima, passport, homeToday, homeTip } from '../../data/borrower'
import { circle } from '../../data/circle'
import CreditPassport from '../../components/CreditPassport'
import StitchCard from '../../components/StitchCard'
import { TeaStall } from '../../components/Illustrations'

export default function Home() {
  const { t, n, tk } = useLang()
  return (
    <div className="space-y-5 px-4 py-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-base text-slate">{t(S.greeting)},</p>
          <h1 className="text-3xl font-semibold text-ink">{t(rahima.firstName)}</h1>
          <p className="text-sm text-slate">{t(rahima.business)}</p>
        </div>
        <TeaStall className="w-24 shrink-0" />
      </div>

      <Link to="/app/passport" className="block" aria-label={t(S.seePassport)}>
        <CreditPassport
          compact
          holder={t(rahima.name)}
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
      </Link>

      <StitchCard className="p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-ink">{t(S.today)}</h2>
          <span className="text-sm text-slate">{n(homeToday.entries)}{t(S.entries)}</span>
        </div>
        <div className="mt-1 font-serif text-[40px] font-semibold leading-tight text-ink">{tk(homeToday.total)}</div>
        <div className="mt-1 flex gap-4 text-base text-slate">
          <span>{t(S.sales)} <b className="font-semibold text-ink">{tk(homeToday.sales)}</b></span>
          <span>{t(S.baki)} <b className="font-semibold text-ink">{tk(homeToday.baki)}</b></span>
        </div>
        <Link to="/app/khata" className="mt-4 inline-flex items-center gap-1 font-medium text-blue-500">
          {t(S.openKhata)} <ArrowRight size={16} />
        </Link>
      </StitchCard>

      <Link to="/app/circle" className="flex items-center gap-4 rounded-[14px] bg-mist p-4">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-blue-700">
          <Users size={22} strokeWidth={1.6} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="font-semibold text-ink">{t(S.circle)}</div>
          <div className="text-sm text-ink">
            <b>{n(circle.streakWeeks)}</b> {t(S.circleStatus)}
          </div>
          <div className="mt-0.5 flex items-center gap-1 text-sm text-slate">
            <HeartHandshake size={14} /> {t(S.circleSupport)}
          </div>
        </div>
        <ArrowRight size={18} className="text-blue-700" />
      </Link>

      <div className="flex gap-3 rounded-[14px] border border-mist p-4">
        <Lightbulb size={22} strokeWidth={1.6} className="mt-0.5 shrink-0 text-blue-700" />
        <p className="text-base leading-relaxed text-ink">{t(homeTip)}</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Link to="/app/link" className="rounded-[14px] border border-blue-300 p-4">
          <Link2 size={22} strokeWidth={1.6} className="text-blue-700" />
          <div className="mt-2 font-semibold text-ink">{t(S.linkData)}</div>
          <div className="text-sm text-slate">{t(S.linkDataSub)}</div>
        </Link>
        <Link to="/app/second-look" className="rounded-[14px] border border-blue-300 p-4">
          <SearchCheck size={22} strokeWidth={1.6} className="text-blue-700" />
          <div className="mt-2 font-semibold text-ink">{t(S.secondLook)}</div>
          <div className="text-sm text-slate">{t(S.secondLookSub)}</div>
        </Link>
      </div>
    </div>
  )
}
