// Serve o HTML de um convite através deste domínio, para que a apresentação
// o possa percorrer (scroll automático) como se fosse uma pessoa a ver no ecrã.
// Os ficheiros do convite (imagens, scripts, fontes) continuam a vir do site original,
// graças ao <base href> inserido no topo do documento.
// GET /api/page?url=<link do convite>  — só aceita domínios da Limïntso.

const ALLOWED = [/\.limintso\.vip$/i, /(^|\.)limintso\.com$/i]

const escAttr = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

export default async function handler(req, res) {
  let target
  try { target = new URL(req.query.url) } catch { return res.status(400).send('URL inválido') }
  if (target.protocol !== 'https:' || !ALLOWED.some(r => r.test(target.hostname))) {
    return res.status(400).send('Domínio não permitido')
  }

  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), 15000)
  try {
    const r = await fetch(target, { redirect: 'follow', signal: ctrl.signal, headers: { 'User-Agent': req.headers['user-agent'] || 'Mozilla/5.0', 'Accept': 'text/html' } })
    const type = r.headers.get('content-type') || ''
    if (!r.ok || !type.includes('text/html')) return res.status(502).send(`Convite indisponível (${r.status})`)

    const final = new URL(r.url || target.href)
    let html = await r.text()

    // remover CSP em <meta> (impediria o script abaixo) e <base> existentes
    html = html.replace(/<meta[^>]+http-equiv=["']?content-security-policy["']?[^>]*>/gi, '')
    html = html.replace(/<base\s[^>]*>/gi, '')

    // o convite "acha" que está no seu endereço original (caminho + parâmetros)
    const head = `<base href="${escAttr(final.href)}">` +
      `<script>try{history.replaceState(null,'',location.origin+${JSON.stringify(final.pathname + final.search)})}catch(e){}</script>`

    html = /<head[^>]*>/i.test(html)
      ? html.replace(/<head[^>]*>/i, m => m + head)
      : head + html

    res.setHeader('Content-Type', 'text/html; charset=utf-8')
    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600')
    return res.status(200).send(html)
  } catch (e) {
    return res.status(504).send('Tempo esgotado ao carregar o convite')
  } finally {
    clearTimeout(timer)
  }
}
