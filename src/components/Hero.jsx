import bci from '../assets/bci.jpg'
import bim from '../assets/bim.jpg'
import Icon from './Icon'
import { useLang } from '../i18n'
import { scrollToId } from '../utils'

export default function Hero() {
  const { t } = useLang()
  const h = t.hero
  return (
    <>
      <section id="topo" className="container hero">
        <div className="hero-text">
          <div className="pill anim" style={{ '--d': '0ms' }}>
            <span className="dots"><i className="bg-green" /><i className="bg-red" /><i className="bg-yellow" /></span>
            {h.pill}
          </div>
          <h1 className="hero-title anim" style={{ '--d': '120ms' }}>
            {h.pre}<span className="t-red">{h.hl}</span>{h.post}
          </h1>
          <div className="tri-bar anim" style={{ '--d': '220ms' }}><i /><i /><i /></div>
          <p className="hero-lead anim" style={{ '--d': '260ms' }}>{h.lead}</p>
          <div className="btn-row anim" style={{ '--d': '360ms' }}>
            <a href="#contacto" onClick={e => { e.preventDefault(); scrollToId('contacto') }} className="btn btn-dark btn-lg">
              {h.cta1} <Icon name="arrow" size={16} width={2.2} />
            </a>
            <a href="#servicos" onClick={e => { e.preventDefault(); scrollToId('servicos') }} className="btn btn-outline btn-lg">{h.cta2}</a>
          </div>
        </div>

        <div className="hero-visual anim" style={{ '--d': '200ms' }}>
          <span className="slant slant-yellow" aria-hidden="true" />
          <span className="slant slant-red" aria-hidden="true" />
          <span className="slant slant-green" aria-hidden="true" />
          <figure className="hero-main zoom"><img src={bci} alt={h.alt1} /></figure>
          <figure className="hero-small zoom float"><img src={bim} alt={h.alt2} /></figure>
          <div className="hero-badge float" style={{ animationDelay: '1.5s' }}>
            <strong>360º</strong>
            <span>{h.badge}</span>
          </div>
        </div>
      </section>

      <section className="container stats" aria-label={h.statsLabel}>
        {t.stats.map(s => (
          <div key={s.value} className="stat">
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </section>
    </>
  )
}
