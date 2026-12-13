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
import { useLang } from '../i18n'
import { scrollToId } from '../utils'

// Cada álbum mostra uma só foto de capa; o resto abre em "Ver galeria".
// Para juntar um novo casal ou evento: acrescente um álbum aqui
// e o título/legendas correspondentes em src/i18n/pt.js e en.js (photo.albums).
const ALBUMS = [
  { cover: { src: w1, pos: '50% 35%' }, photos: [w1, w2, w3] },
  { cover: { src: bci, pos: '40% 30%' }, photos: [bci] },
  { cover: { src: bim, pos: '60% 50%' }, photos: [bim] },
]

export default function Photography() {
  const { t } = useLang()
  const ph = t.photo
  const [open, setOpen] = useState(null)

  return (
    <section id="fotografia" className="section container">
      <div className="section-head">
        <Reveal>
          <div className="eyebrow">{ph.eyebrow}</div>
          <h2 className="h2">{ph.title}</h2>
        </Reveal>
        <Reveal as="p" delay={100} className="section-aside">{ph.aside}</Reveal>
      </div>

      <div className="mt-lg">
        <SwipeGrid className="grid-4" label={ph.label}>
          {ALBUMS.map((a, i) => {
            const txt = ph.albums[i]
            return (
              <Reveal as="article" key={i} delay={i * 90} className="album lift zoom">
                <button className="album-btn" onClick={() => setOpen(i)} aria-label={`${ph.view}: ${txt.title}`}>
                  <img src={a.cover.src} alt="" style={{ objectPosition: a.cover.pos }} loading="lazy" />
                  <span className="album-shade" />
                  <span className="album-info">
                    <span className="album-tag">{txt.tag}</span>
                    <strong>{txt.title}</strong>
                    <span className="album-more">
                      {a.photos.length > 1 ? ph.more(a.photos.length) : ph.one}
                      <Icon name="arrow" size={16} width={2.2} />
                    </span>
                  </span>
                </button>
              </Reveal>
            )
          })}
          <Reveal delay={270} className="card card-dark album-cta">
            <div className="eco-stripes small" aria-hidden="true"><i className="bg-green" /><i className="bg-red" /><i className="bg-yellow" /></div>
            <span className="wordmark rel">LIMÏNTSO<small>PHOTOGRAPHY</small></span>
            <h3 className="rel">{ph.ctaTitle}</h3>
            <a href="#contacto" onClick={e => { e.preventDefault(); scrollToId('contacto') }} className="btn btn-white rel">{ph.cta} <Icon name="arrow" size={16} width={2.2} /></a>
          </Reveal>
        </SwipeGrid>
      </div>

      {open !== null && (
        <Lightbox
          photos={ALBUMS[open].photos.map((src, j) => ({ src, alt: ph.albums[open].alts[j] || ph.albums[open].title }))}
          title={ph.albums[open].title}
          onClose={() => setOpen(null)}
        />
      )}
    </section>
  )
}
