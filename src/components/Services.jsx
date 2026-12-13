import Reveal from './Reveal'
import Icon from './Icon'
import bim from '../assets/bim.jpg'
import { SERVICES, SPECIALIZED } from '../data/content'
import { scrollToId } from '../utils'

const STROKE = { red: '#E3262B', green: '#0E9A48', yellow: '#D9A900' }

function ServiceCard({ s, i }) {
  const dark = s.variant === 'dark'
  const photo = s.variant === 'photo'
  return (
    <Reveal delay={(i % 3) * 90} className={`card service lift ${dark ? 'card-dark' : ''} ${photo ? 'service-photo zoom' : ''}`}>
      {photo && <><img src={bim} alt="" className="cover" /><div className="shade" /></>}
      <div className="service-inner">
        <div className="service-head">
          <span className="icon-box"><Icon name={s.icon} size={26} stroke={photo ? '#fff' : STROKE[s.color]} /></span>
          <span className="mono muted">{s.n}</span>
        </div>
        <h3>{s.title}</h3>
        <p>{s.text}</p>
        <div className="chips chips-soft">{s.tags.map(t => <span key={t}>{t}</span>)}</div>
        <span className={`accent-line bg-${s.color}`} aria-hidden="true" />
      </div>
    </Reveal>
  )
}

export default function Services() {
  return (
    <section id="servicos" className="band band-soft">
      <div className="section container">
        <div className="section-head">
          <Reveal>
            <div className="eyebrow">02 — Serviços</div>
            <h2 className="h2">A base estratégica e criativa de que a sua marca precisa.</h2>
          </Reveal>
          <Reveal as="p" delay={100} className="section-aside">
            Actuamos onde a marca precisa de clareza, presença e consistência: da estratégia à produção visual, do website ao conteúdo que chega ao público.
          </Reveal>
        </div>

        <div className="grid-3 mt-lg">
          {SERVICES.map((s, i) => <ServiceCard key={s.n} s={s} i={i} />)}
        </div>

        <Reveal className="card specialized">
          <strong>Serviços especializados</strong>
          <div className="chips chips-soft chips-lg">{SPECIALIZED.map(t => <span key={t}>{t}</span>)}</div>
          <a href="#ecossistema" onClick={e => { e.preventDefault(); scrollToId('ecossistema') }} className="link-arrow">
            Conhecer o ecossistema <Icon name="arrow" size={16} width={2.2} />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
