import { Link, useNavigate } from 'react-router-dom'
import { ChevronRight, Headset } from 'lucide-react'
import { useLang } from '../../i18n/LangContext'
import { lender as S } from '../../i18n/strings'
import { applicants, applicantsSummary } from '../../data/applicants'
import { StatusPill } from '../../components/TrustBadge'
import { useDemo } from '../../state/DemoContext'
import PageTitle from '../../components/PageTitle'
import { decisionPill } from './decision'

export default function Applicants() {
  const { t, n } = useLang()
  const { decisions } = useDemo()
  const nav = useNavigate()
  return (
    <div>
      <PageTitle title={t(S.navApplicants)} sub={t(S.applicantsSub)} />
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {applicantsSummary.map((s, i) => (
          <div key={i} className="rounded-[14px] bg-mist p-4">
            <div className="text-sm text-slate">{t(s.label)}</div>
            <div className="mt-1 font-serif text-3xl font-semibold text-ink">{n(s.value)}</div>
          </div>
        ))}
      </div>

      <div className="relative overflow-x-auto rounded-[14px] border border-mist">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-white text-xs uppercase tracking-wider text-slate">
            <tr className="border-b border-mist">
              <th className="px-4 py-3 font-semibold">{t(S.name)}</th>
              <th className="px-4 py-3 font-semibold">{t(S.area)}</th>
              <th className="px-4 py-3 font-semibold">{t(S.score)}</th>
              <th className="px-4 py-3 font-semibold">{t(S.coverage)}</th>
              <th className="px-4 py-3 font-semibold">{t(S.flags)}</th>
              <th className="px-4 py-3 font-semibold">{t(S.status)}</th>
              <th className="px-4 py-3"><span className="sr-only">{t(S.view)}</span></th>
            </tr>
          </thead>
          <tbody>
            {applicants.map((a, i) => {
              const d = decisions[a.id]
              return (
                <tr
                  key={a.id}
                  onClick={() => nav(`/lender/applicants/${a.id}`)}
                  className={`cursor-pointer border-b border-mist last:border-0 hover:bg-mist ${i % 2 ? 'bg-mist/50' : 'bg-white'}`}
                >
                  <td className="px-4 py-3">
                    <Link to={`/lender/applicants/${a.id}`} className="font-semibold text-ink hover:text-blue-700" onClick={(e) => e.stopPropagation()}>
                      {t(a.name)}
                    </Link>
                    {a.assisted && (
                      <span className="ml-2 inline-flex items-center gap-1 rounded-full border border-blue-500 px-2 py-0.5 align-middle text-[11px] font-semibold text-blue-700">
                        <Headset size={12} className="text-blue-500" /> {t(S.assisted)}
                      </span>
                    )}
                    <div className="text-xs text-slate">{t(a.business)}</div>
                  </td>
                  <td className="px-4 py-3 text-ink">{t(a.area)}</td>
                  <td className="px-4 py-3">
                    <span className="font-serif text-lg font-semibold text-ink">{n(a.score)}</span>
                    <span className="text-xs text-slate"> / {n(900)}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-24 overflow-hidden rounded-full bg-mist ring-1 ring-blue-300/40">
                        <div className="h-full rounded-full bg-blue-500" style={{ width: `${a.coverage}%` }} />
                      </div>
                      <span className="tabular-nums text-ink">{n(a.coverage)}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    {a.flagCount === 0 ? (
                      <span className="text-slate">{t(S.none)}</span>
                    ) : (
                      <StatusPill tone={a.flags[0].tone}>{n(a.flagCount)}</StatusPill>
                    )}
                  </td>
                  <td className="px-4 py-3">{d && d !== 'pending' ? decisionPill(d, t) : <StatusPill tone={a.status.tone}>{t(a.status.label)}</StatusPill>}</td>
                  <td className="px-4 py-3 text-blue-700">
                    <ChevronRight size={18} />
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
