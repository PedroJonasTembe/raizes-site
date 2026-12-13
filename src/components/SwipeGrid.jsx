import { Children, useEffect, useRef, useState } from 'react'
import { useLang } from '../i18n'

// Grelha no computador; no telemóvel passa a carrossel com swipe e indicadores
export default function SwipeGrid({ className = 'grid-3', label, dark = false, children }) {
  const { t } = useLang()
  const ref = useRef(null)
  const [active, setActive] = useState(0)
  const count = Children.count(children)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let ticking = false
    const update = () => {
      ticking = false
      const items = Array.from(el.children)
      const left = el.scrollLeft
      let best = 0, dist = Infinity
      items.forEach((it, i) => {
        const d = Math.abs(it.offsetLeft - el.offsetLeft - left)
        if (d < dist) { dist = d; best = i }
      })
      // no fim do scroll, o último cartão fica activo
      if (left + el.clientWidth >= el.scrollWidth - 4) best = items.length - 1
      setActive(best)
    }
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update) } }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  const goTo = i => {
    const el = ref.current
    const item = el?.children[i]
    if (item) el.scrollTo({ left: item.offsetLeft - el.offsetLeft - parseFloat(getComputedStyle(el).paddingLeft || 0), behavior: 'smooth' })
  }

  return (
    <>
      <div ref={ref} className={`${className} swipe`} role="region" aria-label={label}>
        {children}
      </div>
      <div className={`swipe-dots ${dark ? 'is-dark' : ''}`} aria-hidden="true">
        {Array.from({ length: count }, (_, i) => (
          <button key={i} type="button" tabIndex={-1} className={i === active ? 'on' : ''} onClick={() => goTo(i)} />
        ))}
        <span className="swipe-hint">{t.swipe.hint}</span>
      </div>
    </>
  )
}
