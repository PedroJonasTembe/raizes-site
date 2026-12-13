import { useEffect, useState, useCallback } from 'react'
import Reveal from './Reveal'
import Icon from './Icon'
import SwipeGrid from './SwipeGrid'
import bci from '../assets/bci.jpg'
import bim from '../assets/bim.jpg'
import w1 from '../assets/w1.jpg'
import w3 from '../assets/w3.jpg'
import { scrollToId } from '../utils'

const PHOTOS = [
  { src: bci, alt: 'Assinatura de parceria corporativa', cap: 'Corporativo · Parcerias', pos: '40% 30%' },
  { src: bim, alt: 'Painel de conferência corporativa', cap: 'Eventos · Conferências', pos: '60% 50%' },
  { src: w1, alt: 'Retrato de noivos', cap: 'Casamento · Retrato dos noivos', pos: '50% 35%' },
  { src: w3, alt: 'Noivos num momento íntimo', cap: 'Casamento · Momentos', pos: '50% 45%' },
]

function Lightbox({ index, onClose, onMove }) {
  useEffect(() => {
    const k = e => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onMove(1)
      if (e.key === 'ArrowLeft') onMove(-1)
    }
    window.addEventListener('keydown', k)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [onClose, onMove])
  const p = PHOTOS[index]
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={p.cap} onClick={onClose}>
      <button className="lb-btn lb-close" aria-label="Fechar" onClick={onClose}><Icon name="close" size={22} width={2.2} /></button>
      <button className="lb-btn lb-prev" aria-label="Foto anterior" onClick={e => { e.stopPropagation(); onMove(-1) }}><Icon name="arrow" size={22} width={2.2} style={{ transform: 'rotate(180deg)' }} /></button>
      <figure onClick={e => e.stopPropagation()}>
        <img src={p.src} alt={p.alt} />
        <figcaption>{p.cap} <span className="mono">{index + 1}/{PHOTOS.length}</span></figcaption>
      </figure>
      <button className="lb-btn lb-next" aria-label="Foto seguinte" onClick={e => { e.stopPropagation(); onMove(1) }}><Icon name="arrow" size={22} width={2.2} /></button>
    </div>
  )
}

function Photo({ i, className = '', delay = 0, onOpen }) {
  const p = PHOTOS[i]
  return (
    <Reveal as="figure" delay={delay} className={`photo-card lift zoom ${className}`}>
      <button className="photo-btn" onClick={() => onOpen(i)} aria-label={`Ampliar: ${p.cap}`}>
        <img src={p.src} alt={p.alt} style={{ objectPosition: p.pos }} loading="lazy" />
      </button>
      <figcaption>{p.cap}</figcaption>
    </Reveal>
  )
}

export default function Gallery() {
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])
  const move = useCallback(d => setOpen(i => (i + d + PHOTOS.length) % PHOTOS.length), [])

  return (
    <section id="trabalho" className="section container">
      <div className="section-head">
        <Reveal>
          <div className="eyebrow">04 — Em campo</div>
          <h2 className="h2">Imagem que dá presença a marcas, eventos e casamentos.</h2>
        </Reveal>
        <Reveal as="p" delay={100} className="section-aside">
          Da cobertura corporativa ao dia do casamento: fotografia com direcção visual, pronta para redes, websites, álbuns e campanhas.
        </Reveal>
      </div>

      <div className="mt-lg">
        <SwipeGrid label="Galeria">
          <Photo i={0} onOpen={setOpen} /><Photo i={1} delay={90} onOpen={setOpen} /><Photo i={2} delay={180} onOpen={setOpen} />
        </SwipeGrid>
      </div>
      <div className="gallery-row">
        <Photo i={3} className="gallery-w3" onOpen={setOpen} />
        <Reveal delay={100} className="card card-dark photo-cta lift">
          <div className="eco-stripes small" aria-hidden="true"><i className="bg-green" /><i className="bg-red" /><i className="bg-yellow" /></div>
          <div className="rel">
            <span className="wordmark">LIMÏNTSO<small>PHOTOGRAPHY</small></span>
            <h3>Cada momento do seu dia, registado com direcção visual.</h3>
            <p>Casamentos, estúdio, eventos sociais e corporativos. Fotografias editadas, organizadas por projecto e entregues numa galeria online optimizada.</p>
          </div>
          <div className="photo-cta-foot rel">
            <ul className="dash-list light">
              <li>Direcção visual e captação profissional</li>
              <li>Galeria online e entrega optimizada</li>
              <li>Conteúdo pronto para redes e campanhas</li>
            </ul>
            <a href="#contacto" onClick={e => { e.preventDefault(); scrollToId('contacto') }} className="btn btn-white">Marcar sessão <Icon name="arrow" size={16} width={2.2} /></a>
          </div>
        </Reveal>
      </div>

      {open !== null && <Lightbox index={open} onClose={close} onMove={move} />}
    </section>
  )
}
