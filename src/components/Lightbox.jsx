import { useEffect, useState } from 'react'
import Icon from './Icon'
import { useLang } from '../i18n'

// Galeria em ecrã inteiro: setas, teclado (← → Esc) e swipe no telemóvel
export default function Lightbox({ photos, title, start = 0, onClose }) {
  const { t } = useLang()
  const [i, setI] = useState(start)
  const [touchX, setTouchX] = useState(null)
  const move = d => setI(v => (v + d + photos.length) % photos.length)

  useEffect(() => {
    const k = e => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') move(1)
      if (e.key === 'ArrowLeft') move(-1)
    }
    window.addEventListener('keydown', k)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [onClose])

  const p = photos[i]
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}
      onTouchStart={e => setTouchX(e.touches[0].clientX)}
      onTouchEnd={e => {
        if (touchX === null) return
        const dx = e.changedTouches[0].clientX - touchX
        if (Math.abs(dx) > 40) move(dx < 0 ? 1 : -1)
        setTouchX(null)
      }}>
      <button className="lb-btn lb-close" aria-label={t.lightbox.close} onClick={onClose}><Icon name="close" size={22} width={2.2} /></button>
      {photos.length > 1 && (
        <button className="lb-btn lb-prev" aria-label={t.lightbox.prev} onClick={e => { e.stopPropagation(); move(-1) }}>
          <Icon name="arrow" size={22} width={2.2} style={{ transform: 'rotate(180deg)' }} />
        </button>
      )}
      <figure onClick={e => e.stopPropagation()}>
        <img src={p.src} alt={p.alt} key={p.src} />
        <figcaption>{title} <span className="mono">{i + 1}/{photos.length}</span></figcaption>
      </figure>
      {photos.length > 1 && (
        <button className="lb-btn lb-next" aria-label={t.lightbox.next} onClick={e => { e.stopPropagation(); move(1) }}>
          <Icon name="arrow" size={22} width={2.2} />
        </button>
      )}
    </div>
  )
}
