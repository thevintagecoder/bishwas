import { useEffect, useRef } from 'react'
import { NavLink, Outlet, Link, useLocation } from 'react-router-dom'
import { Home, BookOpenText, BookMarked, Users, HandCoins, ArrowLeft, Link2, SearchCheck, Sparkles, Moon, Headset } from 'lucide-react'
import { LangProvider, useLang } from '../i18n/LangContext'
import { app as A, home as H } from '../i18n/strings'
import LangToggle from '../components/LangToggle'
import PrototypeBadge from '../components/PrototypeBadge'
import Logo from '../components/Logo'
import TourBar from '../components/TourBar'
import { useDemo } from '../state/DemoContext'

export default function PhoneFrame() {
  return (
    <LangProvider initial="bn">
      <PhoneInner />
    </LangProvider>
  )
}

const tabs = [
  { to: '/app/home', icon: Home, label: A.tabHome },
  { to: '/app/khata', icon: BookOpenText, label: A.tabKhata },
  { to: '/app/passport', icon: BookMarked, label: A.tabPassport },
  { to: '/app/circle', icon: Users, label: A.tabCircle },
  { to: '/app/loans', icon: HandCoins, label: A.tabLoans },
]

function PhoneInner() {
  const { t } = useLang()
  const { mode, agent } = useDemo()
  const { pathname } = useLocation()
  const scroller = useRef<HTMLDivElement>(null)
  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 })
  }, [pathname])
  const onboarding = pathname.startsWith('/app/onboarding')

  return (
    <div className="min-h-screen bg-white md:bg-mist">
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-14 md:min-h-screen md:px-6 md:py-6">
        {/* Desktop side panel: context for the audience */}
        <aside className="hidden w-72 shrink-0 lg:block">
          <Logo />
          <p className="mt-4 text-sm text-slate">{t(A.phoneCaption)}</p>
          <div className="mt-6 space-y-2">
            <SideLink to="/app/onboarding" icon={<Sparkles size={16} />} label={t(A.restartOnboarding)} />
            <SideLink to="/app/link" icon={<Link2 size={16} />} label={t(H.linkData)} />
            <SideLink to="/app/second-look" icon={<SearchCheck size={16} />} label={t(H.secondLook)} />
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {mode === 'shariah' && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-medium text-blue-700 ring-1 ring-blue-300">
                <Moon size={13} /> {t(A.shariahOn)}
              </span>
            )}
            {agent && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-medium text-blue-700 ring-1 ring-blue-300">
                <Headset size={13} /> {t(A.agentOn)}
              </span>
            )}
          </div>
          <Link to="/" className="mt-8 inline-flex items-center gap-1.5 text-sm text-blue-700 hover:underline">
            <ArrowLeft size={16} /> {t(A.exitApp)}
          </Link>
        </aside>

        {/* The phone */}
        <div className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-white md:h-[min(860px,calc(100vh-48px))] md:w-[400px] md:rounded-[44px] md:border-[10px] md:border-ink md:shadow-[var(--shadow-booklet)]">
          {/* status strip */}
          <div className="flex shrink-0 items-center justify-between gap-2 border-b border-mist bg-white px-4 pt-3 pb-2 md:pt-4">
            <Link to="/" className="inline-flex items-center gap-1 text-xs font-medium text-blue-700" aria-label={t(A.exitApp)}>
              <ArrowLeft size={14} /> <span className="hidden min-[380px]:inline">Bishwas</span>
            </Link>
            <PrototypeBadge />
            <LangToggle />
          </div>

          <div ref={scroller} className="relative flex-1 overflow-y-auto overscroll-contain">
            <Outlet />
          </div>

          {!onboarding && (
            <nav className="grid shrink-0 grid-cols-5 border-t border-mist bg-white pb-[max(env(safe-area-inset-bottom),6px)]" aria-label="Borrower app">
              {tabs.map(({ to, icon: Icon, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    `flex flex-col items-center gap-0.5 py-2 text-[12px] font-medium transition-colors duration-300 ${isActive ? 'text-blue-700' : 'text-slate'}`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className={`grid h-8 w-12 place-items-center rounded-full ${isActive ? 'bg-mist' : ''}`}>
                        <Icon size={22} strokeWidth={isActive ? 2 : 1.6} />
                      </span>
                      {t(label)}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          )}
        </div>
      </div>
      <TourBar />
    </div>
  )
}

function SideLink({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) {
  return (
    <Link to={to} className="flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 text-sm text-ink ring-1 ring-mist hover:ring-blue-300">
      <span className="text-blue-700">{icon}</span>
      {label}
    </Link>
  )
}
