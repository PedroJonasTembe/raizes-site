import Reveal from './Reveal'
import Icon from './Icon'
import SwipeGrid from './SwipeGrid'
import { useLang } from '../i18n'
import { SERVICE_META } from '../data/content'
import { scrollToId } from '../utils'

const STROKE = { red: '#E3262B', green: '#0E9A48', yellow: '#D9A900' }

export default function Services() {
  const { t } = useLang()
  const s = t.services
  return (
    <section id="servicos" className="band band-soft">
      <div className="section container">
        <div className="section-head">
          <Reveal>
            <div className="eyebrow">{s.eyebrow}</div>
            <h2 className="h2">{s.title}</h2>
          </Reveal>
          <Reveal as="p" delay={100} className="section-aside">{s.aside}</Reveal>
        </div>

        <div className="mt-lg">
          <SwipeGrid label={s.swipeLabel}>
            {s.items.map((item, i) => {
              const m = SERVICE_META[i]
              return (
                <Reveal key={m.n} delay={(i % 3) * 90} className="card service lift">
                  <div className="service-inner">
                    <div className="service-head">
                      <span className="icon-box"><Icon name={m.icon} size={26} stroke={STROKE[m.color]} /></span>
                      <span className="mono muted">{m.n}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                    <div className="chips chips-soft">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                    <span className={`accent-line bg-${m.color}`} aria-hidden="true" />
                  </div>
                </Reveal>
              )
            })}
          </SwipeGrid>
        </div>

        <Reveal className="card specialized">
          <strong>{s.specTitle}</strong>
          <div className="chips chips-soft chips-lg">{s.spec.map(x => <span key={x}>{x}</span>)}</div>
          <a href="#limintso" onClick={e => { e.preventDefault(); scrollToId('limintso') }} className="link-arrow">
            {s.link} <Icon name="arrow" size={16} width={2.2} />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
