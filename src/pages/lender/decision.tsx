import type { L } from '../../i18n/LangContext'
import { lender as S } from '../../i18n/strings'
import { StatusPill } from '../../components/TrustBadge'
import type { Decision } from '../../state/DemoContext'

export function decisionPill(d: Decision, t: (l: L) => string) {
  if (d === 'approved') return <StatusPill tone="good">{t(S.approve)} ✓</StatusPill>
  if (d === 'review') return <StatusPill tone="caution">{t(S.inReview)}</StatusPill>
  if (d === 'declined') return <StatusPill tone="risk">{t(S.decline)}</StatusPill>
  return null
}
