// ─────────────────────────────────────────────
// Contactos da Raízes — altere aqui e o site todo actualiza
// ─────────────────────────────────────────────
export const CONTACT = {
  whatsapp: '258870781197', // só dígitos, com o indicativo 258
  phoneDisplay: '+258 87 078 1197',
  phoneHref: 'tel:+258870781197',
  email: 'raizes@raizesmz.com',
  website: 'https://www.raizesmz.com',
  websiteDisplay: 'www.raizesmz.com',
  limintsoUrl: 'https://rsvp.limintso.com/',
}

export const waLink = (text = '') =>
  `https://wa.me/${CONTACT.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`

export const WA_DEFAULT_MSG = 'Olá Raízes, gostaria de saber mais sobre os vossos serviços.'
