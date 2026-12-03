import { FlaskConical } from 'lucide-react'

/** Shown on every screen: this is a mockup with invented data. */
export default function PrototypeBadge({ className = '' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border border-dashed border-blue-300 bg-white px-2.5 py-1 text-[11px] font-medium leading-none text-blue-700 whitespace-nowrap ${className}`}
      title="Static prototype. All names, numbers and scores are invented mock data."
    >
      <FlaskConical size={12} strokeWidth={1.75} aria-hidden />
      Prototype — mock data
    </span>
  )
}
