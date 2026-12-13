import { useEffect, useRef, useState } from 'react'
import Icon from './Icon'
import logo from '../assets/raizes.png'
import { CONTACT, waLink } from '../config'
import { useLang } from '../i18n'

const C = 2 * Math.PI * 23 // perímetro do anel de progresso

export default function FloatingActions() {
  const { t } = useLang()
  const f = t.fab
  const [open, setOpen] = useState(false)
  const [progress, setProgress] = useState(0)
  const [showTop, setShowTop] = useState(false)
  const panelRef = useRef(null)

  // Progresso do scroll + mostrar o botão de topo
  useEffect(() => {
    let ticking = false
    const update = () => {
      ticking = false
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(y / max, 1) : 0)
      setShowTop(y > 500)
    }
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update) } }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
  }, [])

  // Fechar o painel com Esc ou clique fora
  useEffect(() => {
    if (!open) return
    const onKey = e => e.key === 'Escape' && setOpen(false)
    const onClick = e => { if (panelRef.current && !panelRef.current.contains(e.target)) setOpen(false) }
    window.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => { window.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick) }
  }, [open])

  return (
    <div className="fab" ref={panelRef}>
      <div className={`fab-panel ${open ? 'is-open' : ''}`} aria-hidden={!open} id="fab-panel">
        <div className="fab-panel-head">
          <span className="fab-avatar"><img src={logo} alt="" /></span>
          <div>
            <strong>{f.title}</strong>
            <span><i className="online" />{f.status}</span>
          </div>
        </div>
        <a href={waLink(f.waDefault)} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>
          <span className="fab-ic bg-green"><Icon name="whatsapp" size={18} stroke="#fff" width={2} /></span>{f.whatsapp}
        </a>
        <a href={CONTACT.phoneHref} tabIndex={open ? 0 : -1}>
          <span className="fab-ic bg-yellow"><Icon name="phone" size={18} stroke="#111" width={2} /></span>{f.call}
        </a>
        <a href={`mailto:${CONTACT.email}`} tabIndex={open ? 0 : -1}>
          <span className="fab-ic bg-red"><Icon name="mail" size={18} stroke="#fff" width={2} /></span>{f.email}
        </a>
      </div>

      <div className="fab-row">
        <button type="button" className={`to-top ${showTop ? 'is-visible' : ''}`} aria-label={f.toTop}
          tabIndex={showTop ? 0 : -1} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <svg className="to-top-ring" width="52" height="52" viewBox="0 0 52 52" aria-hidden="true">
            <circle cx="26" cy="26" r="23" className="track" />
            <circle cx="26" cy="26" r="23" className="bar" strokeDasharray={C} strokeDashoffset={C * (1 - progress)} />
          </svg>
          <Icon name="up" size={18} width={2.2} />
        </button>
        <button type="button" className="fab-main" aria-expanded={open} aria-controls="fab-panel" onClick={() => setOpen(o => !o)}>
          <span className="fab-dot"><Icon name={open ? 'close' : 'chat'} size={open ? 18 : 20} stroke="#fff" width={open ? 2.4 : 2} /></span>
          <span className="fab-label">{open ? f.close : f.open}</span>
        </button>
      </div>
    </div>
  )
}
