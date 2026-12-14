import { useEffect, useState } from 'react'
import QRCode from 'qrcode'
import Icon from '../components/Icon'
import logo from '../assets/raizes.png'
import limWhite from '../assets/limintso-white.png'
import { CONTACT, waLink } from '../config'

// Serviços: cada um abre o WhatsApp com a mensagem já escrita
const SERVICES = [
  { icon: 'target', color: '#E3262B', name: 'Estratégia & Comunicação' },
  { icon: 'pen', color: '#0E9A48', name: 'Branding & Design' },
  { icon: 'screen', color: '#D9A900', name: 'Websites & Landing pages' },
  { icon: 'chart', color: '#E3262B', name: 'Marketing Digital' },
  { icon: 'camera', color: '#0E9A48', name: 'Fotografia & Vídeo' },
  { icon: 'bulb', color: '#D9A900', name: 'Consultoria Criativa' },
]

const svcMsg = name => `Olá Raízes! Gostaria de saber mais sobre: ${name}.`

function vcard() {
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:;Raízes Agência Digital;;;',
    'FN:Raízes Agência Digital',
    'ORG:Raízes Agência Digital',
    `TEL;TYPE=CELL,VOICE:${CONTACT.phoneDisplay.replace(/\s/g, '')}`,
    `EMAIL;TYPE=WORK:${CONTACT.email}`,
    `URL:${CONTACT.website}`,
    `URL;TYPE=Instagram:${CONTACT.instagram}`,
    'ADR;TYPE=WORK:;;Av. Ahmed Sekou Touré 3638;Maputo;;;Moçambique',
    'NOTE:Estratégia, branding, websites, marketing digital, fotografia e vídeo.',
    'END:VCARD',
  ].join('\r\n')
}

function saveContact() {
  const blob = new Blob([vcard()], { type: 'text/vcard;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'Raizes-Agencia-Digital.vcf'
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 2000)
}

export default function Cartao() {
  const [qr, setQr] = useState('')
  const [toast, setToast] = useState('')
  const pageUrl = typeof window !== 'undefined' ? window.location.href.split('#')[0] : ''

  useEffect(() => {
    QRCode.toString(pageUrl, { type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: '#111111', light: '#ffffff' } })
      .then(setQr).catch(() => setQr(''))
  }, [pageUrl])

  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(''), 2400)
    return () => clearTimeout(id)
  }, [toast])

  const share = async () => {
    const data = { title: 'Raízes Agência Digital', text: 'Contactos e serviços da Raízes Agência Digital', url: pageUrl }
    try {
      if (navigator.share) { await navigator.share(data); return }
      await navigator.clipboard.writeText(pageUrl)
      setToast('Link copiado')
    } catch (e) {
      if (e?.name !== 'AbortError') setToast('Não foi possível partilhar')
    }
  }

  const QUICK = [
    { icon: 'whatsapp', label: 'WhatsApp', href: waLink('Olá Raízes! Vim pelo vosso cartão digital.'), ext: true, cls: 'q-green' },
    { icon: 'phone', label: 'Ligar', href: CONTACT.phoneHref, cls: 'q-yellow' },
    { icon: 'mail', label: 'E-mail', href: `mailto:${CONTACT.email}`, cls: 'q-red' },
    { icon: 'contact', label: 'Guardar', onClick: saveContact, cls: 'q-ink' },
  ]

  const LINKS = [
    { icon: 'globe', title: 'Website', sub: CONTACT.websiteDisplay, href: '../', ext: false },
    { icon: 'instagram', title: 'Instagram', sub: CONTACT.instagramHandle, href: CONTACT.instagram, ext: true },
    { icon: 'pin', title: 'Localização', sub: 'Av. Ahmed Sekou Touré, 3638 · Maputo', href: CONTACT.mapsUrl, ext: true },
  ]

  return (
    <div className="page">
      <main className="card-wrap">
        {/* capa */}
        <header className="cover">
          <div className="cover-stripes" aria-hidden="true"><i /><i /><i /></div>
          <button className="icon-btn share" onClick={share} aria-label="Partilhar cartão">
            <Icon name="share" size={18} width={2} />
          </button>
        </header>

        {/* perfil */}
        <section className="profile">
          <div className="logo-box"><img src={logo} alt="Raízes Agência Digital" /></div>
          <h1>Raízes Agência Digital</h1>
          <p className="tagline">Damos estrutura visual, digital e comercial às marcas.</p>
          <div className="meta">
            <span><i className="dot g" /><i className="dot r" /><i className="dot y" /></span>
            Maputo, Moçambique · desde 2019
          </div>
        </section>

        {/* acções rápidas */}
        <nav className="quick" aria-label="Contactos rápidos">
          {QUICK.map((q, i) => {
            const inner = <><span className={`q-ic ${q.cls}`}><Icon name={q.icon} size={22} width={2} /></span><span>{q.label}</span></>
            return q.onClick
              ? <button key={q.label} className="q-item" onClick={q.onClick} style={{ '--i': i }}>{inner}</button>
              : <a key={q.label} className="q-item" href={q.href} style={{ '--i': i }} {...(q.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{inner}</a>
          })}
        </nav>

        {/* CTA principal */}
        <a className="cta" href={waLink('Olá Raízes! Gostaria de pedir um orçamento para um projecto.')} target="_blank" rel="noopener noreferrer">
          <span>
            <strong>Pedir orçamento</strong>
            <small>Resposta rápida pelo WhatsApp</small>
          </span>
          <span className="cta-arrow"><Icon name="arrow" size={20} width={2.2} /></span>
        </a>

        {/* serviços */}
        <section className="block">
          <div className="block-head">
            <h2>Serviços</h2>
            <span className="hint">Toque para falar connosco</span>
          </div>
          <div className="services">
            {SERVICES.map((s, i) => (
              <a key={s.name} className="svc" href={waLink(svcMsg(s.name))} target="_blank" rel="noopener noreferrer" style={{ '--i': i }}>
                <span className="svc-ic"><Icon name={s.icon} size={20} stroke={s.color} /></span>
                <span className="svc-name">{s.name}</span>
              </a>
            ))}
          </div>
        </section>

        {/* links */}
        <section className="block">
          <h2>Encontre-nos</h2>
          <div className="links">
            {LINKS.map(l => (
              <a key={l.title} className="link" href={l.href} {...(l.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                <span className="link-ic"><Icon name={l.icon} size={20} width={1.9} /></span>
                <span className="link-txt"><strong>{l.title}</strong><small>{l.sub}</small></span>
                <Icon name="arrow" size={18} width={2} className="link-arrow" />
              </a>
            ))}
          </div>
          <div className="map">
            <iframe title="Mapa — Raízes Agência Digital, Maputo" src={CONTACT.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </section>

        {/* ecossistema */}
        <section className="block">
          <h2>Ecossistema Raízes</h2>
          <a className="eco" href={CONTACT.limintsoCard} target="_blank" rel="noopener noreferrer">
            <div className="eco-hatch" aria-hidden="true" />
            <img src={limWhite} alt="Limïntso Web-Convites" />
            <p>Convites digitais, RSVP, gestão de convidados e check-in.</p>
            <span className="eco-go">Abrir cartão Limïntso <Icon name="arrow" size={16} width={2.2} /></span>
          </a>
        </section>

        {/* QR */}
        <section className="block qr-block">
          <div className="qr" aria-label="Código QR deste cartão" role="img" dangerouslySetInnerHTML={{ __html: qr }} />
          <div>
            <strong>Partilhe este cartão</strong>
            <p>Mostre o código QR ou envie o link a quem precisar dos nossos serviços.</p>
            <button className="btn-share" onClick={share}><Icon name="share" size={16} width={2} /> Partilhar</button>
          </div>
        </section>

        <footer className="foot">
          <div className="tri" aria-hidden="true"><i /><i /><i /></div>
          <span>© {new Date().getFullYear()} Raízes Agência Digital</span>
        </footer>
      </main>

      <div className={`toast ${toast ? 'show' : ''}`} role="status">{toast}</div>
    </div>
  )
}
