import { useEffect, useRef, useState } from 'react'
import logo from '../assets/raizes.png'
import Icon from './Icon'
import LangSwitch from './LangSwitch'
import { useLang } from '../i18n'
import { CONTACT, waLink } from '../config'
import { scrollToId } from '../utils'

export default function Header() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const drawerRef = useRef(null)
  const toggleRef = useRef(null)

  useEffect(() => {
    const onScroll = () => { setScrolled(window.scrollY > 10); if (window.scrollY < 300) setActive('') }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const sections = t.nav.items.map(n => document.getElementById(n.id)).filter(Boolean)
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id) })
    }, { rootMargin: '-45% 0px -50% 0px' })
    sections.forEach(s => io.observe(s))
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect() }
  }, [t])

  // Bloquear o scroll da página com o menu aberto, Esc fecha, foco vai para o menu
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (open) drawerRef.current?.querySelector('a, button')?.focus()
    const onKey = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => { setOpen(false); toggleRef.current?.focus() }
  const go = (e, id) => { e.preventDefault(); setOpen(false); scrollToId(id) }

  return (
    <>
      <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
        <nav className="container nav">
          <a href="#topo" onClick={e => go(e, 'topo')} className="nav-logo" aria-label={t.nav.home}>
            <img src={logo} alt="Raízes Agência Digital" width="421" height="130" />
          </a>
          <div className="nav-links">
            {t.nav.items.map(n => (
              <a key={n.id} href={`#${n.id}`} onClick={e => go(e, n.id)} className={active === n.id ? 'active' : ''}>{n.label}</a>
            ))}
          </div>
          <div className="nav-right">
            <LangSwitch />
            <a href="#contacto" onClick={e => go(e, 'contacto')} className="btn btn-dark nav-cta">{t.nav.cta}</a>
            <button ref={toggleRef} className="nav-toggle" aria-label={open ? t.nav.close : t.nav.open}
              aria-expanded={open} aria-controls="drawer" onClick={() => setOpen(o => !o)}>
              <span className={`burger ${open ? 'is-open' : ''}`} aria-hidden="true"><i /><i /><i /></span>
            </button>
          </div>
        </nav>
      </header>

      <div className={`drawer-backdrop ${open ? 'is-open' : ''}`} onClick={close} aria-hidden="true" />
      <aside id="drawer" ref={drawerRef} className={`drawer ${open ? 'is-open' : ''}`} aria-hidden={!open} aria-label={t.nav.menu}>
        <div className="drawer-head">
          <img src={logo} alt="" className="drawer-logo" />
          <button className="drawer-close" onClick={close} aria-label={t.nav.close} tabIndex={open ? 0 : -1}>
            <Icon name="close" size={20} width={2.2} />
          </button>
        </div>

        <nav className="drawer-nav">
          {t.nav.items.map((n, i) => (
            <a key={n.id} href={`#${n.id}`} onClick={e => go(e, n.id)} tabIndex={open ? 0 : -1}
              className={active === n.id ? 'active' : ''} style={{ transitionDelay: `${open ? 80 + i * 40 : 0}ms` }}>
              <span className="mono">0{i + 1}</span>{n.label}
              <Icon name="arrow" size={18} width={2} className="drawer-arrow" />
            </a>
          ))}
        </nav>

        <div className="drawer-lang">
          <span className="mono tiny muted">{t.nav.language.toUpperCase()}</span>
          <LangSwitch variant="full" />
        </div>

        <div className="drawer-foot">
          <a href="#contacto" onClick={e => go(e, 'contacto')} tabIndex={open ? 0 : -1} className="btn btn-red btn-block">
            {t.nav.cta} <Icon name="arrow" size={16} width={2.2} />
          </a>
          <div className="drawer-contacts">
            <a href={waLink(t.fab.waDefault)} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}><Icon name="whatsapp" size={16} />{CONTACT.phoneDisplay}</a>
            <a href={`mailto:${CONTACT.email}`} tabIndex={open ? 0 : -1}><Icon name="mail" size={16} />{CONTACT.email}</a>
          </div>
        </div>
      </aside>
    </>
  )
}
