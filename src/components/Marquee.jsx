import { MARQUEE } from '../data/content'

export default function Marquee() {
  const items = [...MARQUEE, ...MARQUEE]
  return (
    <div className="marquee" aria-label="Serviços da Raízes">
      <div className="marquee-track">
        {items.map(([label, color], i) => (
          <span key={i} className="marquee-item" aria-hidden={i >= MARQUEE.length}>
            {label}<i className={`t-${color}`}>●</i>
          </span>
        ))}
      </div>
    </div>
  )
}
