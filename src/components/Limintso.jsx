import Reveal from './Reveal'
import Icon from './Icon'
import SwipeGrid from './SwipeGrid'
import limWhite from '../assets/limintso-white.png'
import ck1 from '../assets/ck1.jpg'
import ck2 from '../assets/ck2.jpg'
import ck3 from '../assets/ck3.jpg'
import { CONTACT } from '../config'
import { scrollToId } from '../utils'

const STEPS = [
  { n: '01', icon: 'mail', color: '#E3262B', title: 'Convite digital', text: 'Web-convite e Save the Date com programa, mapa e música.' },
  { n: '02', icon: 'check', color: '#F2C500', title: 'RSVP', text: 'O convidado confirma a presença online, num clique.' },
  { n: '03', icon: 'user', color: '#0E9A48', title: 'Gestão de convidados', text: 'Lista, mesas e acompanhantes sempre actualizados.' },
  { n: '04', icon: 'qr', color: '#fff', title: 'Check-in', text: 'Entrada por QR Code e presenças ao vivo no dia.' },
]

export default function Limintso() {
  return (
    <section id="limintso" className="band band-black">
      <div className="hatch" aria-hidden="true" />
      <div className="section container rel">
        <div className="section-head">
          <Reveal>
            <img src={limWhite} alt="Limïntso Web-Convites" className="rsvp-logo" />
            <div className="eyebrow t-yellow mt-md">03 — Limïntso Web-Convites</div>
            <h2 className="h2">Do convite ao check-in, num só sistema.</h2>
          </Reveal>
          <Reveal delay={100} className="btn-row no-mt">
            <a href={CONTACT.limintsoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-yellow">Ver Limïntso <Icon name="arrow" size={16} width={2.2} /></a>
            <a href="#contacto" onClick={e => { e.preventDefault(); scrollToId('contacto') }} className="btn btn-outline-light">Pedir orçamento</a>
          </Reveal>
        </div>

        <div className="mt-lg">
          <SwipeGrid className="grid-4" label="Do convite ao check-in" dark>
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 90} className="card lim-step lift">
                <div className="lim-step-head">
                  <span className="feat-icon"><Icon name={s.icon} size={18} stroke={s.color} /></span>
                  <span className="mono muted">{s.n}</span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </SwipeGrid>
        </div>

        <div className="mt-md">
          <SwipeGrid label="Check-in Limïntso em eventos" dark>
            <Reveal as="figure" className="photo-card lift zoom">
              <img src={ck2} alt="Equipa de check-in com tablets junto ao ecrã do RSVP Limïntso" />
              <figcaption>Presenças ao vivo no ecrã</figcaption>
            </Reveal>
            <Reveal as="figure" delay={90} className="photo-card lift zoom">
              <img src={ck1} alt="Check-in de convidado em tablet" style={{ objectPosition: '60% 50%' }} />
              <figcaption>Check-in na recepção</figcaption>
            </Reveal>
            <Reveal as="figure" delay={180} className="photo-card lift zoom">
              <img src={ck3} alt="Pesquisa de convidado na lista do RSVP" style={{ objectPosition: '50% 70%' }} />
              <figcaption>Pesquisa rápida por nome</figcaption>
            </Reveal>
          </SwipeGrid>
        </div>
      </div>
    </section>
  )
}
