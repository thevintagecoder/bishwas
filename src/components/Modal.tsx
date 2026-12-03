import { X } from 'lucide-react'
import { useEffect, type ReactNode } from 'react'

export default function Modal({
  open,
  onClose,
  title,
  children,
  contained = false,
}: {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  /** contained = stays inside the phone frame (absolute) instead of covering the page */
  contained?: boolean
}) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])
  if (!open) return null
  return (
    <div
      className={`${contained ? 'absolute' : 'fixed'} inset-0 z-40 flex items-end justify-center bg-ink/40 sm:items-center`}
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className="anim-rise max-h-[90%] w-full max-w-md overflow-y-auto rounded-t-[16px] bg-white p-5 shadow-[var(--shadow-modal)] sm:rounded-[16px]"
      >
        <div className="mb-3 flex items-start justify-between gap-3">
          <h2 className="text-xl font-semibold text-ink">{title}</h2>
          <button type="button" onClick={onClose} className="rounded-full p-1.5 text-slate hover:bg-mist" aria-label="Close">
            <X size={20} strokeWidth={1.75} />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}
