import { Scale, Info } from 'lucide-react'
import { useLang } from '../../i18n/LangContext'
import { lender as S } from '../../i18n/strings'
import { fairness } from '../../data/lender'
import PageTitle from '../../components/PageTitle'
import { StatusPill } from '../../components/TrustBadge'

export default function Fairness() {
  const { t, n } = useLang()
  return (
    <div>
      <PageTitle title={t(S.navFairness)} sub={t(S.fairnessSub)} />
      <p className="-mt-3 mb-6 text-sm text-slate">{t(fairness.period)}</p>
      <div className="grid gap-6 lg:grid-cols-2">
        <Chart title={t(S.byGender)} bars={fairness.byGender.map((b) => ({ label: t(b.label), value: b.value, display: `${n(b.value)}%` }))} />
        <Chart title={t(S.byDistrict)} bars={fairness.byDistrict.map((b) => ({ label: t(b.label), value: b.value, display: `${n(b.value)}%` }))} />
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_1fr]">
        <div className="flex gap-3 rounded-[14px] bg-mist p-5">
          <Scale size={24} strokeWidth={1.6} className="mt-0.5 shrink-0 text-blue-700" />
          <p className="text-ink">{t(S.fairnessNote)}</p>
        </div>
        <div className="rounded-[14px] border border-mist p-5">
          <StatusPill tone="good">{t(S.alertLine)}</StatusPill>
          <p className="mt-3 flex gap-2 text-sm text-ink">
            <Info size={16} className="mt-0.5 shrink-0 text-blue-700" /> {t(fairness.alert)}
          </p>
        </div>
      </div>
    </div>
  )
}

/** Static vertical bar chart in SVG. Axis 0–100%. Values come from mock data. */
function Chart({ title, bars }: { title: string; bars: { label: string; value: number; display: string }[] }) {
  const { n } = useLang()
  const H = 200
  const top = 16
  const bw = 44
  const gap = 28
  const left = 36
  const W = left + bars.length * (bw + gap)
  const y = (v: number) => top + H - (v / 100) * H
  return (
    <section className="rounded-[14px] border border-mist p-5">
      <h2 className="text-lg font-semibold text-ink">{title}</h2>
      <svg viewBox={`0 0 ${W} ${H + top + 44}`} className="mt-4 w-full" style={{ maxWidth: W * 1.5 }} role="img" aria-label={`${title}: ${bars.map((b) => `${b.label} ${b.display}`).join(', ')}`}>
        {[0, 25, 50, 75, 100].map((g) => (
          <g key={g}>
            <line x1={left} x2={W} y1={y(g)} y2={y(g)} stroke="var(--color-mist)" strokeWidth="1" />
            <text x={left - 8} y={y(g) + 4} textAnchor="end" fontSize="11" fill="var(--color-slate)">{n(g)}%</text>
          </g>
        ))}
        {bars.map((b, i) => {
          const x = left + gap / 2 + i * (bw + gap)
          return (
            <g key={b.label}>
              <rect x={x} y={y(b.value)} width={bw} height={(b.value / 100) * H} rx="6" fill="var(--color-blue-500)" />
              <text x={x + bw / 2} y={y(b.value) - 6} textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--color-ink)">{b.display}</text>
              <text x={x + bw / 2} y={top + H + 20} textAnchor="middle" fontSize="12" fill="var(--color-ink)">{b.label}</text>
            </g>
          )
        })}
      </svg>
    </section>
  )
}
