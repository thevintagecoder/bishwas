import { useLang } from '../i18n/LangContext'

export default function LangToggle({ className = '' }: { className?: string }) {
  const { lang, setLang } = useLang()
  const opt = (l: 'bn' | 'en', label: string) => (
    <button
      type="button"
      onClick={() => setLang(l)}
      aria-pressed={lang === l}
      className={`px-2.5 py-1 text-xs font-semibold rounded-full transition-colors duration-300 ${
        lang === l ? 'bg-blue-700 text-white' : 'text-blue-700 hover:bg-mist'
      }`}
    >
      {label}
    </button>
  )
  return (
    <div role="group" aria-label="Language" className={`inline-flex rounded-full border border-blue-300 bg-white p-0.5 ${className}`}>
      {opt('bn', 'বাংলা')}
      {opt('en', 'EN')}
    </div>
  )
}
