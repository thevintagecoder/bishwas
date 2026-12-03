import { createContext, useContext, useState, type ReactNode } from 'react'

export type Lang = 'bn' | 'en'
/** Every user-facing string is stored as a pair, so both languages sit side by side. */
export type L = { bn: string; en: string }

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯']

/** Display-only: swaps 0-9 for Bangla digits. No arithmetic happens here. */
export function toBnDigits(s: string | number): string {
  return String(s).replace(/[0-9]/g, (d) => BN_DIGITS[Number(d)])
}

/** Display-only: adds South-Asian grouping (1,00,000) to a hardcoded number. */
export function group(n: number): string {
  return n.toLocaleString('en-IN')
}

type Ctx = {
  lang: Lang
  setLang: (l: Lang) => void
  t: (l: L) => string
  /** format a hardcoded number for the current language */
  n: (v: string | number) => string
  /** format a taka amount: ৳12,500 / ৳১২,৫০০ */
  tk: (v: number) => string
}

const LangCtx = createContext<Ctx | null>(null)

export function LangProvider({ initial, children }: { initial: Lang; children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initial)
  const n = (v: string | number) => {
    const s = typeof v === 'number' ? group(v) : v
    return lang === 'bn' ? toBnDigits(s) : s
  }
  const value: Ctx = {
    lang,
    setLang,
    t: (l) => l[lang],
    n,
    tk: (v) => '৳' + n(v),
  }
  return (
    <LangCtx.Provider value={value}>
      <div lang={lang} className="contents">
        {children}
      </div>
    </LangCtx.Provider>
  )
}

export function useLang() {
  const c = useContext(LangCtx)
  if (!c) throw new Error('useLang must be used inside LangProvider')
  return c
}
