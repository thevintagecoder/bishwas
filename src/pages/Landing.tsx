import { Link } from 'react-router-dom'
import {
  ArrowRight, BookOpenText, Smartphone, LayoutDashboard, PlayCircle, Mic, ShieldCheck, TrendingUp, Users, Moon, Building2,
  PenLine, SearchCheck, BookMarked, QrCode, Wallet,
} from 'lucide-react'
import { LangProvider, useLang } from '../i18n/LangContext'
import { landing as S, app as A } from '../i18n/strings'
import { passport, rahima } from '../data/borrower'
import LangToggle from '../components/LangToggle'
import PrototypeBadge from '../components/PrototypeBadge'
import Logo from '../components/Logo'
import RiverDivider from '../components/RiverDivider'
import StitchCard from '../components/StitchCard'
import CreditPassport from '../components/CreditPassport'
import { TeaStall, Rickshaw, VegCart, VillageShop, SmallFactory, SewingMachine, FishingBoat, Hen, ManyMore, FeaturePhone } from '../components/Illustrations'
import TourBar from '../components/TourBar'
import { TagPill } from '../components/DocBits'
import { docTiers, docsFootnote } from '../data/documents'

export default function Landing() {
  return (
    <LangProvider initial="en">
      <LandingInner />
    </LangProvider>
  )
}

const featureIcons = [Mic, BookOpenText, TrendingUp, Users, Moon, Building2]
const howIcons = [PenLine, SearchCheck, BookMarked, QrCode, Wallet]

function LandingInner() {
  const { t, n, tk } = useLang()
  const features = S.features as { bn: string; en: string }[]
  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-mist bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3">
          <Logo />
          <nav className="flex flex-wrap items-center gap-2 text-sm">
            <Link to="/app/home" className="hidden rounded-lg px-3 py-2 text-ink hover:bg-mist md:inline-block">{t(S.nav_app)}</Link>
            <Link to="/lender/applicants" className="hidden rounded-lg px-3 py-2 text-ink hover:bg-mist md:inline-block">{t(S.nav_lender)}</Link>
            <Link to="/app/khata?voice=1&tour=1" className="hidden rounded-lg px-3 py-2 font-medium text-blue-700 hover:bg-mist sm:inline-block">{t(S.nav_tour)}</Link>
            <LangToggle />
            <PrototypeBadge />
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-12 pb-10 md:grid-cols-[1.15fr_0.85fr] md:pt-20">
        <div className="anim-rise">
          <div className="eyebrow">{t(S.kicker)}</div>
          <h1 className="mt-3 text-5xl font-semibold leading-[1.05] text-ink md:text-7xl">
            {t(S.title)}
            <span className="mt-2 block text-2xl font-medium text-blue-700 md:text-3xl">{t(S.titleSub)}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink md:text-xl">{t(S.pitch)}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/app/onboarding" className="btn-primary px-6 py-4 text-base">
              <Smartphone size={20} strokeWidth={1.75} /> {t(S.ctaApp)}
            </Link>
            <Link to="/lender/applicants" className="btn-ghost px-6 py-4 text-base">
              <LayoutDashboard size={20} strokeWidth={1.75} /> {t(S.ctaLender)}
            </Link>
          </div>
          <Link to="/app/khata?voice=1&tour=1" className="mt-5 inline-flex items-center gap-2 font-medium text-blue-500 underline-offset-4 hover:underline">
            <PlayCircle size={18} strokeWidth={1.75} /> {t(S.ctaTour)} <ArrowRight size={16} />
          </Link>
          <p className="mt-8 flex max-w-xl items-start gap-2 rounded-xl bg-mist px-4 py-3 text-sm text-ink">
            <ShieldCheck size={18} strokeWidth={1.75} className="mt-0.5 shrink-0 text-blue-700" />
            {t(S.notBank)}
          </p>
        </div>
        <div className="relative mx-auto w-full max-w-sm">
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
            limitLabel={t(A.loanLimit)}
            limit={tk(passport.currentLimit)}
          />
          <div className="mt-4 text-center text-xs text-slate">
            {t(S.freePaid)}
          </div>
        </div>
      </section>

      <RiverDivider />

      {/* Problem */}
      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="text-3xl font-semibold text-ink md:text-4xl">{t(S.problemTitle)}</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {(S.problems as { bn: string; en: string }[]).map((p, i) => (
            <li key={i} className="flex gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-[1.5px] border-dashed border-blue-500 font-serif text-lg font-semibold text-blue-700">
                {n(i + 1)}
              </span>
              <p className="pt-1.5 text-lg leading-relaxed text-ink">{t(p)}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* How it works */}
      <section className="bg-mist py-14">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-3xl font-semibold text-ink md:text-4xl">{t(S.howTitle)}</h2>
          <ol className="relative mt-10 grid grid-cols-1 gap-8 sm:grid-cols-5 sm:gap-4">
            {/* the thread joining the steps */}
            <svg className="absolute left-[8%] right-[8%] top-7 hidden h-1 w-[84%] sm:block" preserveAspectRatio="none" viewBox="0 0 100 2" aria-hidden>
              <line x1="0" y1="1" x2="100" y2="1" stroke="var(--color-blue-500)" strokeWidth="2" strokeDasharray="6 5" vectorEffect="non-scaling-stroke" />
            </svg>
            {(S.how as { bn: string; en: string }[]).map((h, i) => {
              const Icon = howIcons[i]
              return (
                <li key={i} className="relative flex items-center gap-4 sm:flex-col sm:text-center">
                  <span className="relative grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white text-blue-700 ring-1 ring-blue-300">
                    <Icon size={24} strokeWidth={1.5} />
                  </span>
                  <div>
                    <div className="font-serif text-xl font-semibold text-ink">{t(h)}</div>
                    <div className="mt-1 text-sm text-slate">{t((S.howSub as { bn: string; en: string }[])[i])}</div>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="text-3xl font-semibold text-ink md:text-4xl">{t(S.featuresTitle)}</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featureIcons.map((Icon, i) => (
            <StitchCard key={i} className="p-6">
              <Icon size={26} strokeWidth={1.5} className="text-blue-700" />
              <h3 className="mt-4 text-xl font-semibold text-ink">{t(features[i * 2])}</h3>
              <p className="mt-2 leading-relaxed text-slate">{t(features[i * 2 + 1])}</p>
            </StitchCard>
          ))}
        </div>
      </section>

      {/* Documents → loan limit */}
      <section className="mx-auto max-w-6xl px-5 pb-14">
        <div className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-500">{t(S.docsKicker)}</div>
        <h2 className="mt-2 text-3xl font-semibold text-ink md:text-4xl">{t(S.docsTitle)}</h2>
        <p className="mt-3 max-w-3xl text-lg leading-relaxed text-slate">{t(S.docsSub)}</p>

        {/* table on wide screens */}
        <table className="mt-8 hidden w-full text-left md:table">
          <thead>
            <tr className="border-b-2 border-ink text-xs uppercase tracking-[0.14em] text-ink">
              <th className="py-3 pr-4 font-semibold">{t(S.docCol)}</th>
              <th className="py-3 pr-4 font-semibold">{t(S.docGives)}</th>
              <th className="py-3 pr-4 font-semibold">{t(S.docHow)}</th>
              <th className="py-3 font-semibold">{t(S.docLimit)}</th>
            </tr>
          </thead>
          <tbody>
            {docTiers.map((d) => (
              <tr key={d.id} className="border-b border-mist align-top">
                <td className="py-4 pr-4">
                  <div className="font-semibold text-ink">{t(d.name)}</div>
                  <div className="mt-1"><TagPill tag={d.tag} /></div>
                </td>
                <td className="py-4 pr-4 text-slate">{t(d.gives)}</td>
                <td className="py-4 pr-4 text-slate">{t(d.howUsed)}</td>
                <td className={`py-4 ${d.unlocks ? 'font-semibold text-ink' : 'text-slate'}`}>{t(d.limit)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* stacked cards on phones */}
        <ol className="mt-6 space-y-3 md:hidden">
          {docTiers.map((d) => (
            <li key={d.id} className="rounded-[14px] p-4 ring-1 ring-blue-300">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-ink">{t(d.name)}</span>
                <TagPill tag={d.tag} />
              </div>
              <p className="mt-2 text-sm text-slate">{t(d.gives)}</p>
              <p className="mt-1 text-sm text-slate">{t(d.howUsed)}</p>
              <p className={`mt-2 text-sm ${d.unlocks ? 'font-semibold text-blue-700' : 'text-slate'}`}>{t(S.docLimit)}: {t(d.limit)}</p>
            </li>
          ))}
        </ol>

        <p className="mt-6 rounded-[14px] bg-mist p-4 text-lg font-semibold text-ink">{t(docsFootnote.rule)}</p>
        <p className="mt-4 font-medium text-ink">{t(docsFootnote.top)}</p>
        <p className="mt-1 text-sm text-slate">{t(docsFootnote.pilot)}</p>
      </section>

      <RiverDivider />

      {/* SDG */}
      <section className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid items-center gap-8 rounded-[16px] bg-ink p-8 text-white md:grid-cols-[auto_1fr] md:p-12">
          <div className="grid h-28 w-28 place-items-center rounded-full border-2 border-dashed border-blue-300">
            <div className="text-center">
              <div className="text-xs uppercase tracking-[0.2em] text-blue-300">SDG</div>
              <div className="font-serif text-4xl font-semibold">{n('8.10')}</div>
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-semibold md:text-3xl">{t(S.sdgTitle)}</h2>
            <p className="mt-3 max-w-3xl text-lg leading-relaxed text-mist">{t(S.sdgBody)}</p>
            <p className="mt-4 text-sm text-blue-300">{t(S.sdgAlso)}</p>
          </div>
        </div>
      </section>

      {/* Who */}
      <section className="mx-auto max-w-6xl px-5">
        <h2 className="text-2xl font-semibold text-ink md:text-3xl">{t(S.who)}</h2>
      </section>
      <WhoMarquee />
      <section className="mx-auto max-w-6xl px-5 pb-10">
        <div className="mt-12 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link to="/app/onboarding" className="btn-primary px-6 py-4 text-base">{t(S.ctaApp)} <ArrowRight size={18} /></Link>
          <Link to="/lender/applicants" className="btn-ghost px-6 py-4 text-base">{t(S.ctaLender)} <ArrowRight size={18} /></Link>
        </div>
      </section>

      <footer className="border-t border-mist">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-sm text-slate sm:flex-row sm:items-center sm:justify-between">
          <span>{t(S.footer)}</span>
          <PrototypeBadge />
        </div>
      </footer>
      <TourBar />
    </div>
  )
}

const whoIllustrations = [TeaStall, Rickshaw, VegCart, VillageShop, FeaturePhone, SmallFactory, SewingMachine, FishingBoat, Hen]

/**
 * "Who it serves" as a slow, endless strip: each trade passes by in turn and the
 * sequence ends with "…and many more" before it starts again. Pauses on hover.
 * With reduced motion it becomes a still, wrapped grid.
 */
function WhoMarquee() {
  const { t } = useLang()
  const labels = S.whoList as { bn: string; en: string }[]
  const items = (copy: number) => (
    <ul className={`marquee-set flex shrink-0 items-start ${copy ? 'marquee-dup' : ''}`} aria-hidden={copy ? true : undefined}>
      {whoIllustrations.map((Ill, i) => (
        <li key={i} className="w-48 shrink-0 px-4 text-center md:w-56">
          <Ill className="mx-auto w-32 md:w-40" title={t(labels[i])} />
          <div className="mt-2 text-slate">{t(labels[i])}</div>
        </li>
      ))}
      <li className="w-48 shrink-0 px-4 text-center md:w-56">
        <ManyMore className="mx-auto w-32 md:w-40" title={t(S.whoMore)} />
        <div className="mt-2 font-semibold text-blue-700">{t(S.whoMore)}</div>
      </li>
    </ul>
  )
  return (
    <div className="marquee mt-6 overflow-hidden" role="region" aria-label={t(S.who)}>
      <div className="marquee-track flex w-max">
        {items(0)}
        {items(1)}
      </div>
    </div>
  )
}
