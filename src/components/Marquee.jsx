import { useLang } from '../i18n'
import { MARQUEE_COLORS } from '../data/content'

export default function Marquee() {
  const { t } = useLang()
  const base = t.marquee.map((label, i) => [label, MARQUEE_COLORS[i % MARQUEE_COLORS.length]])
  const items = [...base, ...base]
  return (
    <div className="marquee" aria-label={t.marqueeLabel}>
      <div className="marquee-track">
        {items.map(([label, color], i) => (
          <span key={i} className="marquee-item" aria-hidden={i >= base.length}>
            {label}<i className={`t-${color}`}>●</i>
          </span>
        ))}
      </div>
    </div>
  )
}
