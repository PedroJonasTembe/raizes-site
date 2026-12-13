import Reveal from './Reveal'
import Icon from './Icon'
import limWhite from '../assets/limintso-white.png'
import ck1 from '../assets/ck1.jpg'
import ck2 from '../assets/ck2.jpg'
import ck3 from '../assets/ck3.jpg'
import SwipeGrid from './SwipeGrid'
import { RSVP_FEATURES, TIMELINE } from '../data/content'
import { CONTACT } from '../config'
import { scrollToId } from '../utils'

export default function Rsvp() {
  return (
    <section id="rsvp" className="band band-black">
      <div className="hatch" aria-hidden="true" />
      <div className="section container rel">
        <div className="split split-center">
          <Reveal className="split-a">
            <img src={limWhite} alt="Limïntso Web-Convites" className="rsvp-logo" />
            <div className="eyebrow t-yellow mt-md">03 — RSVP em acção</div>
            <h2 className="h2">Entrada organizada, convidados bem recebidos.</h2>
            <p className="body-lg muted-light">O RSVP Limïntso acompanha o evento do convite à porta: a equipa faz o check-in em tablets e o organizador vê as presenças a acontecer.</p>
            <ul className="features">
              {RSVP_FEATURES.map(f => (
                <li key={f.title}>
                  <span className="feat-icon"><Icon name={f.icon} size={18} stroke="#F2C500" /></span>
                  <div><strong>{f.title}</strong><span>{f.text}</span></div>
                </li>
              ))}
            </ul>
            <div className="btn-row">
              <a href={CONTACT.limintsoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-yellow">Conhecer o RSVP Limïntso <Icon name="arrow" size={16} width={2.2} /></a>
              <a href="#contacto" onClick={e => { e.preventDefault(); scrollToId('contacto') }} className="btn btn-outline-light">Pedir orçamento</a>
            </div>
          </Reveal>

          <Reveal as="figure" delay={120} className="split-b rsvp-hero zoom">
            <img src={ck2} alt="Equipa de check-in com tablets junto ao ecrã do RSVP Limïntso" className="cover" />
            <div className="count-badge float">
              <strong>201</strong>
              <span className="mono">PRESENTES REGISTADOS</span>
            </div>
            <figcaption className="live-cap"><i />Contagem ao vivo no ecrã do evento</figcaption>
          </Reveal>
        </div>

        <div className="mt-md">
        <SwipeGrid label="Fotos do check-in" dark>
          <Reveal as="figure" className="photo-card lift zoom">
            <img src={ck1} alt="Check-in de convidado em tablet" style={{ objectPosition: '60% 50%' }} />
            <figcaption>Recepção · check-in no tablet</figcaption>
          </Reveal>
          <Reveal as="figure" delay={100} className="photo-card lift zoom">
            <img src={ck3} alt="Pesquisa de convidado na lista do RSVP" style={{ objectPosition: '50% 70%' }} />
            <figcaption>Pesquisa rápida por nome</figcaption>
          </Reveal>
          <Reveal delay={200} className="card timeline-card lift">
            <div className="mono tiny muted">A EXPERIÊNCIA COMPLETA</div>
            <ol className="timeline">
              {TIMELINE.map(t => (
                <li key={t.title}>
                  <span className={`dot bg-${t.color}`} />
                  <div><strong>{t.title}</strong><span>{t.text}</span></div>
                </li>
              ))}
            </ol>
            <p className="timeline-foot">Ideal para casamentos, aniversários, eventos corporativos, inaugurações e celebrações especiais.</p>
          </Reveal>
        </SwipeGrid>
        </div>
      </div>
    </section>
  )
}
