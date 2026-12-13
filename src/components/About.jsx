import Reveal from './Reveal'
import SwipeGrid from './SwipeGrid'
import { PILLARS } from '../data/content'

export default function About() {
  return (
    <section id="sobre" className="section container">
      <div className="split">
        <Reveal className="split-a">
          <div className="eyebrow">01 — Sobre nós</div>
          <h2 className="h2">Não somos apenas uma agência. Somos uma equipa criativa.</h2>
        </Reveal>
        <Reveal className="split-b body-lg" delay={100}>
          <p>Desde 2019, desenvolvemos estratégias de comunicação visual, produção de conteúdo, marketing digital e experiências audiovisuais que ligam marcas ao seu público de forma emocional e impactante.</p>
          <p>Acreditamos que grandes marcas e grandes eventos merecem uma presença digital à altura da sua visão — campanhas modernas, envolventes e orientadas para resultados.</p>
        </Reveal>
      </div>

      <div className="mt-xl">
        <SwipeGrid label="Missão, visão e valores">
        {PILLARS.map((p, i) => (
          <Reveal key={p.title} delay={i * 100} className={`card pillar lift ${p.dark ? 'card-dark' : 'card-soft'}`}>
            <div className="pillar-head">
              <h3>{p.title}</h3>
              <span className={`skew bg-${p.color}`} aria-hidden="true" />
            </div>
            {p.text && <p>{p.text}</p>}
            {p.tags && <div className="chips chips-outline">{p.tags.map(t => <span key={t}>{t}</span>)}</div>}
          </Reveal>
        ))}
        </SwipeGrid>
      </div>
    </section>
  )
}
