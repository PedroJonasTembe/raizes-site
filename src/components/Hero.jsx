import bci from '../assets/bci.jpg'
import bim from '../assets/bim.jpg'
import Icon from './Icon'
import { STATS } from '../data/content'
import { scrollToId } from '../utils'

export default function Hero() {
  return (
    <>
      <section id="topo" className="container hero">
        <div className="hero-text">
          <div className="pill anim" style={{ '--d': '0ms' }}>
            <span className="dots"><i className="bg-green" /><i className="bg-red" /><i className="bg-yellow" /></span>
            Agência digital · Moçambique · desde 2019
          </div>
          <h1 className="hero-title anim" style={{ '--d': '120ms' }}>
            Damos <span className="t-red">estrutura</span> visual, digital e comercial às marcas.
          </h1>
          <div className="tri-bar anim" style={{ '--d': '220ms' }}><i /><i /><i /></div>
          <p className="hero-lead anim" style={{ '--d': '260ms' }}>
            Unimos estratégia, criatividade e tecnologia para transformar marcas, eventos e experiências em movimentos digitais memoráveis — da identidade ao website, da fotografia ao convite digital.
          </p>
          <div className="btn-row anim" style={{ '--d': '360ms' }}>
            <a href="#contacto" onClick={e => { e.preventDefault(); scrollToId('contacto') }} className="btn btn-dark btn-lg">
              Começar um projecto <Icon name="arrow" size={16} width={2.2} />
            </a>
            <a href="#servicos" onClick={e => { e.preventDefault(); scrollToId('servicos') }} className="btn btn-outline btn-lg">Ver serviços</a>
          </div>
        </div>

        <div className="hero-visual anim" style={{ '--d': '200ms' }}>
          <span className="slant slant-yellow" aria-hidden="true" />
          <span className="slant slant-red" aria-hidden="true" />
          <span className="slant slant-green" aria-hidden="true" />
          <figure className="hero-main zoom">
            <img src={bci} alt="Cobertura fotográfica de assinatura de parceria corporativa" />
          </figure>
          <figure className="hero-small zoom float">
            <img src={bim} alt="Cobertura fotográfica de painel corporativo" />
          </figure>
          <div className="hero-badge float" style={{ animationDelay: '1.5s' }}>
            <strong>360º</strong>
            <span>estratégia + criação + produção</span>
          </div>
        </div>
      </section>

      <section className="container stats" aria-label="Números da Raízes">
        {STATS.map(s => (
          <div key={s.value} className="stat">
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </section>
    </>
  )
}
