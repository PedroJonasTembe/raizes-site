import { useState } from 'react'
import Reveal from './Reveal'
import Icon from './Icon'
import SwipeGrid from './SwipeGrid'
import Lightbox from './Lightbox'
import bci from '../assets/bci.jpg'
import bim from '../assets/bim.jpg'
import w1 from '../assets/w1.jpg'
import w2 from '../assets/w2.jpg'
import w3 from '../assets/w3.jpg'
import { scrollToId } from '../utils'

// Cada álbum mostra uma só foto de capa; o resto abre em "Ver galeria".
// Para juntar um novo casal ou evento, acrescente um álbum aqui.
const ALBUMS = [
  {
    title: 'Casamento',
    tag: 'Casamentos',
    cover: { src: w1, pos: '50% 35%' },
    photos: [
      { src: w1, alt: 'Retrato dos noivos' },
      { src: w2, alt: 'Noivos na sala da recepção' },
      { src: w3, alt: 'Noivos num momento íntimo' },
    ],
  },
  {
    title: 'Assinatura de parceria',
    tag: 'Corporativo',
    cover: { src: bci, pos: '40% 30%' },
    photos: [{ src: bci, alt: 'Assinatura de parceria corporativa' }],
  },
  {
    title: 'Painel e conferência',
    tag: 'Eventos',
    cover: { src: bim, pos: '60% 50%' },
    photos: [{ src: bim, alt: 'Painel de conferência corporativa' }],
  },
]

export default function Photography() {
  const [open, setOpen] = useState(null)

  return (
    <section id="fotografia" className="section container">
      <div className="section-head">
        <Reveal>
          <div className="eyebrow">04 — Limïntso Photography</div>
          <h2 className="h2">Fotografia com direcção visual.</h2>
        </Reveal>
        <Reveal as="p" delay={100} className="section-aside">
          Casamentos, estúdio, eventos sociais e corporativos — editados e entregues numa galeria online.
        </Reveal>
      </div>

      <div className="mt-lg">
        <SwipeGrid className="grid-4" label="Galerias Limïntso Photography">
          {ALBUMS.map((a, i) => (
            <Reveal as="article" key={a.title} delay={i * 90} className="album lift zoom">
              <button className="album-btn" onClick={() => setOpen(i)} aria-label={`Ver galeria: ${a.title}`}>
                <img src={a.cover.src} alt="" style={{ objectPosition: a.cover.pos }} loading="lazy" />
                <span className="album-shade" />
                <span className="album-info">
                  <span className="album-tag">{a.tag}</span>
                  <strong>{a.title}</strong>
                  <span className="album-more">
                    {a.photos.length > 1 ? `Ver galeria · ${a.photos.length} fotos` : 'Ver foto'}
                    <Icon name="arrow" size={16} width={2.2} />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
          <Reveal delay={270} className="card card-dark album-cta">
            <div className="eco-stripes small" aria-hidden="true"><i className="bg-green" /><i className="bg-red" /><i className="bg-yellow" /></div>
            <span className="wordmark rel">LIMÏNTSO<small>PHOTOGRAPHY</small></span>
            <h3 className="rel">O seu dia merece ser bem contado.</h3>
            <a href="#contacto" onClick={e => { e.preventDefault(); scrollToId('contacto') }} className="btn btn-white rel">Marcar sessão <Icon name="arrow" size={16} width={2.2} /></a>
          </Reveal>
        </SwipeGrid>
      </div>

      {open !== null && (
        <Lightbox photos={ALBUMS[open].photos} title={ALBUMS[open].title} onClose={() => setOpen(null)} />
      )}
    </section>
  )
}
