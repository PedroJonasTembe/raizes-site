import Reveal from './Reveal'
import { ADVANTAGES } from '../data/content'

export default function Advantages() {
  return (
    <section id="diferenciais" className="band band-ink">
      <div className="section container split">
        <Reveal className="split-a">
          <div className="eyebrow t-yellow">07 — Diferenciais</div>
          <h2 className="h2">Por que trabalhar com a Raízes?</h2>
          <p className="body-lg muted-light">Reunimos estratégia, criação e produção para que a sua marca nunca tenha uma comunicação fragmentada, improvisada ou sem consistência visual.</p>
          <div className="tri-bar mt-lg"><i /><i /><i /></div>
        </Reveal>
        <div className="split-b adv-grid">
          {ADVANTAGES.map((a, i) => (
            <Reveal key={a.n} delay={i * 80} className="adv">
              <div className={`adv-n t-${a.color}`}>{a.n}</div>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
