import { useState } from 'react'
import Reveal from './Reveal'
import Icon from './Icon'
import { useLang } from '../i18n'
import { CONTACT, waLink } from '../config'

function buildMessage(f, w) {
  return [
    w.intro,
    '',
    `*${w.name}:* ${f.nome.trim()}`,
    f.empresa.trim() ? `*${w.company}:* ${f.empresa.trim()}` : null,
    `*${w.service}:* ${f.servico}`,
    '',
    `*${w.message}:*`,
    f.mensagem.trim(),
  ].filter(l => l !== null).join('\n')
}

export default function Contact() {
  const { t } = useLang()
  const c = t.contact
  const [form, setForm] = useState({ nome: '', empresa: '', servico: '', mensagem: '' })
  const [errors, setErrors] = useState({})
  const [sentUrl, setSentUrl] = useState('')
  const servico = form.servico || c.services[0]

  const set = k => e => {
    setForm(f => ({ ...f, [k]: e.target.value }))
    if (errors[k]) setErrors(er => ({ ...er, [k]: undefined }))
  }

  const submit = e => {
    e.preventDefault()
    const er = {}
    if (form.nome.trim().length < 2) er.nome = c.errName
    if (form.mensagem.trim().length < 5) er.mensagem = c.errMsg
    setErrors(er)
    if (Object.keys(er).length) return

    const url = waLink(buildMessage({ ...form, servico }, c.wa))
    setSentUrl(url)
    // Abre o WhatsApp num novo separador; se o navegador bloquear, abre no mesmo separador
    const win = window.open(url, '_blank')
    if (win) win.opener = null
    else window.location.href = url
  }

  return (
    <section id="contacto" className="section container">
      <Reveal className="contact">
        <div className="contact-stripes" aria-hidden="true"><i className="bg-green" /><i className="bg-ink" /><i className="bg-yellow" /></div>

        <div className="contact-info">
          <div className="eyebrow t-pink">{c.eyebrow}</div>
          <h2 className="h2 h2-xl">{c.title}</h2>
          <p className="body-lg">{c.lead}</p>
          <ul className="contact-list">
            <li><a href={waLink(t.fab.waDefault)} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" />WhatsApp {CONTACT.phoneDisplay}</a></li>
            <li><a href={CONTACT.phoneHref}><Icon name="phone" />{CONTACT.phoneDisplay}</a></li>
            <li><a href={`mailto:${CONTACT.email}`}><Icon name="mail" />{CONTACT.email}</a></li>
            <li><a href={CONTACT.website} target="_blank" rel="noopener noreferrer"><Icon name="globe" />{CONTACT.websiteDisplay}</a></li>
          </ul>
        </div>

        <form className="form" onSubmit={submit} noValidate>
          <h3>{c.formTitle}</h3>
          <div className="form-row">
            <label className={errors.nome ? 'has-error' : ''}>
              {c.name}
              <input name="nome" value={form.nome} onChange={set('nome')} autoComplete="name" placeholder={c.namePh} aria-invalid={!!errors.nome} />
              {errors.nome && <small>{errors.nome}</small>}
            </label>
            <label>
              {c.company}
              <input name="empresa" value={form.empresa} onChange={set('empresa')} autoComplete="organization" placeholder={c.companyPh} />
            </label>
          </div>
          <label>
            {c.service}
            <select name="servico" value={servico} onChange={set('servico')}>
              {c.services.map(s => <option key={s}>{s}</option>)}
            </select>
          </label>
          <label className={errors.mensagem ? 'has-error' : ''}>
            {c.message}
            <textarea name="mensagem" rows={4} value={form.mensagem} onChange={set('mensagem')} placeholder={c.messagePh} aria-invalid={!!errors.mensagem} />
            {errors.mensagem && <small>{errors.mensagem}</small>}
          </label>
          <button type="submit" className="btn btn-green btn-block btn-lg">
            <Icon name="whatsapp" size={18} width={2} /> {c.send}
          </button>
          {sentUrl ? (
            <div className="form-ok" role="status">
              {c.ok}{' '}<a href={sentUrl} target="_blank" rel="noopener noreferrer">{c.okLink}</a>
            </div>
          ) : (
            <p className="form-note">{c.note}</p>
          )}
        </form>
      </Reveal>
    </section>
  )
}
