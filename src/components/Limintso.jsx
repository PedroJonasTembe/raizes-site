import Reveal from './Reveal'
import Icon from './Icon'
import SwipeGrid from './SwipeGrid'
import limWhite from '../assets/limintso-white.png'
import ck1 from '../assets/ck1.jpg'
import ck2 from '../assets/ck2.jpg'
import ck3 from '../assets/ck3.jpg'
import { useLang } from '../i18n'
import { CONTACT } from '../config'
import { scrollToId } from '../utils'

const STEP_META = [
  { n: '01', icon: 'mail', color: '#E3262B' },
  { n: '02', icon: 'check', color: '#F2C500' },
  { n: '03', icon: 'user', color: '#0E9A48' },
  { n: '04', icon: 'qr', color: '#fff' },
]
const PHOTOS = [{ src: ck2 }, { src: ck1, pos: '60% 50%' }, { src: ck3, pos: '50% 70%' }]

export default function Limintso() {
  const { t } = useLang()
  const l = t.lim
  return (
    <section id="limintso" className="band band-black">
      <div className="hatch" aria-hidden="true" />
      <div className="section container rel">
        <div className="section-head">
          <Reveal>
            <img src={limWhite} alt="Limïntso Web-Convites" className="rsvp-logo" />
            <div className="eyebrow t-yellow mt-md">{l.eyebrow}</div>
            <h2 className="h2">{l.title}</h2>
          </Reveal>
          <Reveal delay={100} className="btn-row no-mt">
            <a href={CONTACT.limintsoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-yellow">{l.cta1} <Icon name="arrow" size={16} width={2.2} /></a>
            <a href="#contacto" onClick={e => { e.preventDefault(); scrollToId('contacto') }} className="btn btn-outline-light">{l.cta2}</a>
          </Reveal>
        </div>

        <div className="mt-lg">
          <SwipeGrid className="grid-4" label={l.stepsLabel} dark>
            {l.steps.map((s, i) => (
              <Reveal key={STEP_META[i].n} delay={i * 90} className="card lim-step lift">
                <div className="lim-step-head">
                  <span className="feat-icon"><Icon name={STEP_META[i].icon} size={18} stroke={STEP_META[i].color} /></span>
                  <span className="mono muted">{STEP_META[i].n}</span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </SwipeGrid>
        </div>

        <div className="mt-md lim-photos">
          <Reveal as="figure" className="photo-card photo-feature lift zoom">
            <img src={ck2} alt={l.photos[0].alt} loading="lazy" />
            <figcaption>{l.photos[0].cap}</figcaption>
          </Reveal>
          <div className="lim-rest">
            <SwipeGrid className="grid-2" label={l.photosLabel} dark>
              {PHOTOS.slice(1).map((p, i) => (
                <Reveal as="figure" key={i} delay={(i + 1) * 90} className="photo-card lift zoom">
                  <img src={p.src} alt={l.photos[i + 1].alt} style={{ objectPosition: p.pos }} loading="lazy" />
                  <figcaption>{l.photos[i + 1].cap}</figcaption>
                </Reveal>
              ))}
            </SwipeGrid>
          </div>
        </div>
      </div>
    </section>
  )
}
