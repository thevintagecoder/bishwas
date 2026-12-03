import { NavLink, Outlet, Link } from 'react-router-dom'
import { Users, CircleDot, BellRing, Scale, ArrowLeft, Building2 } from 'lucide-react'
import { LangProvider, useLang } from '../i18n/LangContext'
import { lender as S } from '../i18n/strings'
import { lenderOrg } from '../data/applicants'
import LangToggle from '../components/LangToggle'
import PrototypeBadge from '../components/PrototypeBadge'
import Logo from '../components/Logo'
import TourBar from '../components/TourBar'

const nav = [
  { to: '/lender/applicants', icon: Users, label: S.navApplicants },
  { to: '/lender/circles', icon: CircleDot, label: S.navCircles },
  { to: '/lender/warnings', icon: BellRing, label: S.navWarnings },
  { to: '/lender/fairness', icon: Scale, label: S.navFairness },
]

export default function LenderLayout() {
  return (
    <LangProvider initial="en">
      <Inner />
    </LangProvider>
  )
}

function Inner() {
  const { t } = useLang()
  return (
    <div className="min-h-screen bg-white md:grid md:grid-cols-[248px_1fr]">
      <aside className="hidden border-r border-mist bg-white md:flex md:min-h-screen md:flex-col md:px-4 md:py-5">
        <div className="px-2">
          <Logo />
        </div>
        <div className="mt-6 rounded-[14px] bg-mist p-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-ink">
            <Building2 size={16} className="shrink-0 text-blue-700" /> {t(lenderOrg.name)}
          </div>
          <div className="mt-0.5 text-xs text-slate">{t(lenderOrg.branch)}</div>
        </div>
        <nav className="mt-6 space-y-1" aria-label="Lender dashboard">
          {nav.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-300 ${
                  isActive ? 'bg-blue-700 text-white' : 'text-ink hover:bg-mist'
                }`
              }
            >
              <Icon size={18} strokeWidth={1.7} /> {t(label)}
            </NavLink>
          ))}
        </nav>
        <div className="flex-1" />
        <Link to="/" className="inline-flex items-center gap-1.5 px-2 text-sm text-blue-700 hover:underline">
          <ArrowLeft size={16} /> {t(S.backSite)}
        </Link>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-30 border-b border-mist bg-white/95 backdrop-blur-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-8">
            <div className="flex items-center gap-3">
              <span className="md:hidden">
                <Logo />
              </span>
              <span className="hidden text-sm text-slate md:inline">
                {t(S.dashboard)} · {t(lenderOrg.officer)}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <PrototypeBadge />
              <LangToggle />
            </div>
          </div>
          <nav className="flex gap-1 overflow-x-auto px-3 pb-2 md:hidden" aria-label="Lender dashboard">
            {nav.map(({ to, icon: Icon, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium ${isActive ? 'bg-blue-700 text-white' : 'bg-mist text-ink'}`
                }
              >
                <Icon size={15} /> {t(label)}
              </NavLink>
            ))}
          </nav>
        </header>
        <main className="px-4 py-6 pb-28 md:px-8 md:py-8">
          <Outlet />
        </main>
      </div>
      <TourBar />
    </div>
  )
}
