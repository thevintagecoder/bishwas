import { Wallet, Zap, Flame, Stethoscope, NotebookPen, FileText, Store, Truck, PiggyBank } from 'lucide-react'
import { useLang } from '../i18n/LangContext'
import { docTags, type DocIcon, type DocTag } from '../data/documents'

export const docIcons: Record<DocIcon, typeof Wallet> = {
  zap: Zap, flame: Flame, stethoscope: Stethoscope, notebook: NotebookPen, wallet: Wallet, file: FileText, store: Store, truck: Truck, piggy: PiggyBank,
}

/** Small label for a document tier: Required / Self-declared / If available / Optional */
export function TagPill({ tag }: { tag: DocTag }) {
  const { t } = useLang()
  const cls = tag === 'required' ? 'bg-blue-700 text-white' : tag === 'self' ? 'bg-mist text-blue-700' : 'bg-white text-slate ring-1 ring-blue-300'
  return <span className={`inline-flex whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-semibold ${cls}`}>{t(docTags[tag])}</span>
}
