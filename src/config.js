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
  limintsoCard: 'https://in.limintso.com/limintso-web-convites/',
  instagram: 'https://www.instagram.com/raizes.agenciadigital/',
  instagramHandle: '@raizes.agenciadigital',
  address: 'Av. Ahmed Sekou Touré, 3638 — Maputo, Moçambique',
  mapsUrl: 'https://www.google.com/maps/place/3638+Av.+Ahmed+Sekou+Tour%C3%A9,+Maputo/@-25.9589288,32.5638725,17z',
  mapsEmbed: 'https://maps.google.com/maps?q=-25.9589288,32.5638725&z=16&output=embed',
}

export const waLink = (text = '') =>
  `https://wa.me/${CONTACT.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`

