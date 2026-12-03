import { Link, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { tourSteps } from '../data/tour'
import { useLang } from '../i18n/LangContext'

export function tourHref(i: number) {
  const p = tourSteps[i].path
  return `${p}${p.includes('?') ? '&' : '?'}tour=${i}`
}

/** Floating "Demo tour" pill. Visible only when the URL carries ?tour=N. */
export default function TourBar() {
  const [params] = useSearchParams()
  const { t, n, lang } = useLang()
  const raw = params.get('tour')
  if (raw === null) return null
  const i = Math.max(0, Math.min(tourSteps.length - 1, Number(raw) || 0))
  const last = i === tourSteps.length - 1
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-20 z-50 flex justify-center px-3 md:bottom-6">
      <div className="anim-rise pointer-events-auto flex w-full max-w-xl items-center gap-2 rounded-2xl bg-ink p-2 pl-4 text-white shadow-[var(--shadow-modal)]">
        <div className="min-w-0 flex-1">
          <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-300">
            {lang === 'bn' ? 'ডেমো ট্যুর' : 'Demo tour'} · {n(i + 1)} / {n(tourSteps.length)}
          </div>
          <div className="truncate text-sm font-medium">{t(tourSteps[i].title)}</div>
        </div>
        {i > 0 && (
          <Link to={tourHref(i - 1)} className="grid h-10 w-10 place-items-center rounded-xl text-blue-300 hover:bg-blue-700 hover:text-white" aria-label="Previous step">
            <ArrowLeft size={18} />
          </Link>
        )}
        {last ? (
          <Link to="/" className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-white px-4 text-sm font-semibold text-ink hover:bg-mist">
            {lang === 'bn' ? 'শেষ' : 'Finish'}
          </Link>
        ) : (
          <Link to={tourHref(i + 1)} className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-white px-4 text-sm font-semibold text-ink hover:bg-mist">
            {lang === 'bn' ? 'পরের' : 'Next'} <ArrowRight size={16} />
          </Link>
        )}
        <Link to={tourSteps[i].path.split('?')[0]} className="grid h-10 w-10 place-items-center rounded-xl text-blue-300 hover:bg-blue-700 hover:text-white" aria-label="Exit tour">
          <X size={18} />
        </Link>
      </div>
    </div>
  )
}
