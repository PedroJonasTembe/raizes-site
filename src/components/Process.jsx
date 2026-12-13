import Reveal from './Reveal'
import Icon from './Icon'
import { STEPS } from '../data/content'
import { scrollToId } from '../utils'

export default function Process() {
  return (
    <section id="processo" className="band band-soft">
      <div className="section container">
        <div className="section-head">
          <Reveal>
            <div className="eyebrow">05 — Como trabalhamos</div>
            <h2 className="h2">Da estratégia à experiência final, tudo trabalha como um sistema.</h2>
          </Reveal>
          <Reveal delay={100}>
            <a href="#contacto" onClick={e => { e.preventDefault(); scrollToId('contacto') }} className="btn btn-dark">Agendar diagnóstico <Icon name="arrow" size={16} width={2.2} /></a>
          </Reveal>
        </div>
        <ol className="grid-4 mt-lg steps">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 90} className="card step lift">
              <div className="step-head"><span className={`step-n bg-${s.color}`}>{s.n}</span><span className="dashes" /></div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
