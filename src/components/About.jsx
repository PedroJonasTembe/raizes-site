import Reveal from './Reveal'
import SwipeGrid from './SwipeGrid'
import { useLang } from '../i18n'
import { PILLAR_COLORS } from '../data/content'

export default function About() {
  const { t } = useLang()
  const a = t.about
  return (
    <section id="sobre" className="section container">
      <div className="split">
        <Reveal className="split-a">
          <div className="eyebrow">{a.eyebrow}</div>
          <h2 className="h2">{a.title}</h2>
        </Reveal>
        <Reveal className="split-b body-lg" delay={100}>
          <p>{a.p1}</p>
          <p>{a.p2}</p>
        </Reveal>
      </div>

      <div className="mt-xl">
        <SwipeGrid label={a.swipeLabel}>
          {a.pillars.map((p, i) => (
            <Reveal key={i} delay={i * 100} className="card pillar lift card-soft">
              <div className="pillar-head">
                <h3>{p.title}</h3>
                <span className={`skew bg-${PILLAR_COLORS[i]}`} aria-hidden="true" />
              </div>
              {p.text && <p>{p.text}</p>}
              {p.tags && <div className="chips chips-outline">{p.tags.map(tag => <span key={tag}>{tag}</span>)}</div>}
            </Reveal>
          ))}
        </SwipeGrid>
      </div>
    </section>
  )
}
