import { useEffect, useState } from 'react'
import logo from '../assets/raizes.png'
import { NAV } from '../data/content'
import Icon from './Icon'
import { scrollToId } from '../utils'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => { setScrolled(window.scrollY > 10); if (window.scrollY < 300) setActive('') }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const sections = NAV.map(n => document.getElementById(n.id)).filter(Boolean)
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id) })
    }, { rootMargin: '-45% 0px -50% 0px' })
    sections.forEach(s => io.observe(s))
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect() }
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (e, id) => { e.preventDefault(); setOpen(false); scrollToId(id) }

  return (
    <>
    <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
      <nav className="container nav">
        <a href="#topo" onClick={e => go(e, 'topo')} className="nav-logo" aria-label="Raízes Agência Digital — início">
          <img src={logo} alt="Raízes Agência Digital" width="421" height="130" />
        </a>
        <div className="nav-links">
          {NAV.map(n => (
            <a key={n.id} href={`#${n.id}`} onClick={e => go(e, n.id)} className={active === n.id ? 'active' : ''}>{n.label}</a>
          ))}
        </div>
        <a href="#contacto" onClick={e => go(e, 'contacto')} className="btn btn-dark nav-cta">Iniciar projecto</a>
        <button className="nav-toggle" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} onClick={() => setOpen(o => !o)}>
          <Icon name={open ? 'close' : 'menu'} size={22} width={2.2} />
        </button>
      </nav>
    </header>
      <div className={`mobile-menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        {NAV.map((n, i) => (
          <a key={n.id} href={`#${n.id}`} onClick={e => go(e, n.id)} tabIndex={open ? 0 : -1} style={{ transitionDelay: `${open ? 60 + i * 40 : 0}ms` }}>
            <span className="mono">0{i + 1}</span>{n.label}
          </a>
        ))}
        <a href="#contacto" onClick={e => go(e, 'contacto')} tabIndex={open ? 0 : -1} className="btn btn-red mobile-cta">Iniciar projecto <Icon name="arrow" size={16} width={2.2} /></a>
      </div>
    </>
  )
}
