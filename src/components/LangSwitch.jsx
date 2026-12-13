import { useLang } from '../i18n'

const LANGS = [
  { code: 'pt', short: 'PT', name: 'Português' },
  { code: 'en', short: 'EN', name: 'English' },
]

export default function LangSwitch({ variant = 'compact' }) {
  const { lang, setLang, t } = useLang()
  return (
    <div className={`lang-switch lang-${variant}`} role="group" aria-label={t.nav.language}>
      {LANGS.map(l => (
        <button key={l.code} type="button" lang={l.code} aria-pressed={lang === l.code}
          className={lang === l.code ? 'on' : ''} onClick={() => setLang(l.code)}>
          {variant === 'full' ? l.name : l.short}
        </button>
      ))}
    </div>
  )
}
