import Reveal from './Reveal'
import Icon from './Icon'
import logo from '../assets/raizes.png'
import limWhite from '../assets/limintso-white.png'
import w2 from '../assets/w2.jpg'
import { CONTACT } from '../config'
import { scrollToId } from '../utils'

const toContact = e => { e.preventDefault(); scrollToId('contacto') }

export default function Ecosystem() {
  return (
    <section id="ecossistema" className="section container">
      <Reveal className="center-head">
        <div className="eyebrow">03 — Ecossistema</div>
        <h2 className="h2">Uma marca-mãe. Duas frentes especializadas.</h2>
        <p className="body-lg muted-2">O cliente não recebe peças soltas: recebe uma estrutura integrada onde marca, conteúdo, fotografia, web e experiência digital seguem a mesma direcção.</p>
      </Reveal>

      <Reveal className="flow" delay={100}>
        <span className="flow-pill flow-dark">Raízes · base estratégica</span><i>→</i>
        <span className="flow-pill">Gestão integrada</span><i>→</i>
        <span className="flow-pill">Limïntso · Photography</span><i>→</i>
        <span className="flow-pill flow-red">Uma só experiência</span>
      </Reveal>

      <div className="grid-3 mt-lg eco">
        <Reveal as="article" className="eco-card eco-raizes lift">
          <div className="eco-stripes" aria-hidden="true"><i className="bg-green" /><i className="bg-red" /><i className="bg-yellow" /></div>
          <img src={logo} alt="Raízes Agência Digital" className="eco-logo" />
          <div className="mono small muted eco-label">MARCA-MÃE</div>
          <h3>Estrutura, comunicação e produção.</h3>
          <p>Para marcas que precisam de sair da informalidade visual e apresentar-se com consistência em todos os pontos de contacto.</p>
          <ul className="dash-list">
            <li>Estratégia e posicionamento</li><li>Branding e materiais institucionais</li>
            <li>Websites, landing pages e portfólios</li><li>Redes sociais e conteúdo digital</li>
          </ul>
          <a href="#contacto" onClick={toContact} className="eco-link t-red">Falar com a Raízes →</a>
        </Reveal>

        <Reveal as="article" delay={100} className="eco-card eco-limintso lift">
          <div className="hatch" aria-hidden="true" />
          <img src={limWhite} alt="Limïntso Web-Convites" className="eco-logo" />
          <div className="rsvp-mini float">
            <div className="mono tiny muted">RSVP · CONFIRMAÇÃO</div>
            <strong>Presença confirmada</strong>
            <div className="rsvp-mini-row"><span className="mono">Mesa 07 · 2 lugares</span><span className="ok"><Icon name="check" size={12} stroke="#fff" width={3} /></span></div>
          </div>
          <div className="mono small muted eco-label">EVENTOS DIGITAIS · DESDE 2022</div>
          <h3>O evento começa antes do dia.</h3>
          <p>Web-convites e Save the Date, RSVP e gestão de convidados, mapas, programa, galeria, música e contagem regressiva.</p>
          <div className="chips chips-mono">{['CASAMENTOS', 'ANIVERSÁRIOS', 'CORPORATIVOS', 'INAUGURAÇÕES'].map(t => <span key={t}>{t}</span>)}</div>
          <a href={CONTACT.limintsoUrl} target="_blank" rel="noopener noreferrer" className="eco-link t-yellow">Ver Limïntso →</a>
        </Reveal>

        <Reveal as="article" delay={200} className="eco-card eco-photo lift zoom">
          <img src={w2} alt="Noivos fotografados pela Limïntso Photography" className="cover" style={{ objectPosition: '50% 40%' }} />
          <div className="shade shade-strong" />
          <div className="eco-photo-inner">
            <div className="eco-photo-top">
              <span className="wordmark">LIMÏNTSO<small>PHOTOGRAPHY</small></span>
              <span className="ring-icon"><Icon name="camera" size={18} stroke="#fff" /></span>
            </div>
            <div className="mono small eco-label" style={{ marginTop: 'auto', color: '#D6D6D6' }}>IMAGEM PROFISSIONAL</div>
            <h3>A fotografia que alimenta toda a comunicação.</h3>
            <p>Casamentos, estúdio, eventos sociais, corporativos e imagem para marcas — editadas, organizadas e prontas para redes, websites, catálogos e campanhas.</p>
            <a href="#contacto" onClick={toContact} className="eco-link">Marcar sessão →</a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
