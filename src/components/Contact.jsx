import { useState } from 'react'
import Reveal from './Reveal'
import Icon from './Icon'
import { CONTACT, waLink } from '../config'
import { FORM_SERVICES } from '../data/content'

const EMPTY = { nome: '', empresa: '', servico: FORM_SERVICES[0], mensagem: '' }

function buildMessage(f) {
  return [
    'Olá Raízes! Gostaria de pedir um orçamento.',
    '',
    `*Nome:* ${f.nome.trim()}`,
    f.empresa.trim() ? `*Empresa/evento:* ${f.empresa.trim()}` : null,
    `*Serviço:* ${f.servico}`,
    '',
    '*Mensagem:*',
    f.mensagem.trim(),
  ].filter(l => l !== null).join('\n')
}

export default function Contact() {
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [sentUrl, setSentUrl] = useState('')

  const set = k => e => {
    setForm(f => ({ ...f, [k]: e.target.value }))
    if (errors[k]) setErrors(er => ({ ...er, [k]: undefined }))
  }

  const submit = e => {
    e.preventDefault()
    const er = {}
    if (form.nome.trim().length < 2) er.nome = 'Escreva o seu nome.'
    if (form.mensagem.trim().length < 5) er.mensagem = 'Conte-nos um pouco sobre o projecto.'
    setErrors(er)
    if (Object.keys(er).length) return

    const url = waLink(buildMessage(form))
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
          <div className="eyebrow t-pink">05 — Contacto</div>
          <h2 className="h2 h2-xl">Vamos construir a próxima presença digital da sua marca.</h2>
          <p className="body-lg">Soluções completas de comunicação, imagem, tecnologia e produção visual para marcas, empresas e eventos.</p>
          <ul className="contact-list">
            <li><a href={waLink()} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" />WhatsApp {CONTACT.phoneDisplay}</a></li>
            <li><a href={CONTACT.phoneHref}><Icon name="phone" />{CONTACT.phoneDisplay}</a></li>
            <li><a href={`mailto:${CONTACT.email}`}><Icon name="mail" />{CONTACT.email}</a></li>
            <li><a href={CONTACT.website} target="_blank" rel="noopener noreferrer"><Icon name="globe" />{CONTACT.websiteDisplay}</a></li>
          </ul>
        </div>

        <form className="form" onSubmit={submit} noValidate>
          <h3>Conte-nos sobre o seu projecto</h3>
          <div className="form-row">
            <label className={errors.nome ? 'has-error' : ''}>
              Nome *
              <input name="nome" value={form.nome} onChange={set('nome')} autoComplete="name" placeholder="O seu nome" aria-invalid={!!errors.nome} />
              {errors.nome && <small>{errors.nome}</small>}
            </label>
            <label>
              Empresa / evento
              <input name="empresa" value={form.empresa} onChange={set('empresa')} autoComplete="organization" placeholder="Opcional" />
            </label>
          </div>
          <label>
            Serviço de interesse
            <select name="servico" value={form.servico} onChange={set('servico')}>
              {FORM_SERVICES.map(s => <option key={s}>{s}</option>)}
            </select>
          </label>
          <label className={errors.mensagem ? 'has-error' : ''}>
            Mensagem *
            <textarea name="mensagem" rows={4} value={form.mensagem} onChange={set('mensagem')} placeholder="Fale-nos da sua marca, evento ou objectivo" aria-invalid={!!errors.mensagem} />
            {errors.mensagem && <small>{errors.mensagem}</small>}
          </label>
          <button type="submit" className="btn btn-green btn-block btn-lg">
            <Icon name="whatsapp" size={18} width={2} /> Enviar pelo WhatsApp
          </button>
          {sentUrl ? (
            <div className="form-ok" role="status">
              A conversa no WhatsApp foi aberta com os seus dados — só falta tocar em enviar. Não abriu?{' '}
              <a href={sentUrl} target="_blank" rel="noopener noreferrer">Abrir o WhatsApp</a>
            </div>
          ) : (
            <p className="form-note">Ao enviar, abre-se o WhatsApp com a mensagem já preenchida para a Raízes.</p>
          )}
        </form>
      </Reveal>
    </section>
  )
}
