// Verifica, no servidor, se um convite está disponível e se pode ser mostrado num iframe.
// GET /api/check?url=<link do convite>
// Só aceita os domínios da Limïntso, para não servir de proxy aberto.

const ALLOWED = [/\.limintso\.vip$/i, /(^|\.)limintso\.com$/i]

function frameVerdict(headers) {
  const xfo = (headers.get('x-frame-options') || '').toLowerCase()
  const csp = headers.get('content-security-policy') || ''
  const fa = (csp.match(/frame-ancestors([^;]*)/i) || [])[1]
  let embeddable = true
  let reason = ''
  if (xfo.includes('deny')) { embeddable = false; reason = 'X-Frame-Options: DENY' }
  else if (xfo.includes('sameorigin')) { embeddable = false; reason = 'X-Frame-Options: SAMEORIGIN' }
  if (fa !== undefined) {
    const v = fa.trim()
    if (v === "'none'" || v === "'self'" || (v && !v.includes('*'))) { embeddable = false; reason = `CSP frame-ancestors ${v}` }
  }
  return { embeddable, reason, xfo: xfo || null, frameAncestors: fa ? fa.trim() : null }
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  const url = req.query.url
  let target
  try { target = new URL(url) } catch { return res.status(400).json({ ok: false, error: 'URL inválido' }) }
  if (target.protocol !== 'https:' || !ALLOWED.some(r => r.test(target.hostname))) {
    return res.status(400).json({ ok: false, error: 'Domínio não permitido' })
  }

  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), 12000)
  try {
    const r = await fetch(target, { method: 'GET', redirect: 'follow', signal: ctrl.signal, headers: { 'User-Agent': 'Mozilla/5.0 LimintsoExibicao/1.0' } })
    const verdict = frameVerdict(r.headers)
    // scripts "module" de outro domínio só correm com CORS: necessário para o modo de scroll automático
    let moduleCors = null
    try {
      const html = await r.text()
      const m = html.match(/<script[^>]+type=["']module["'][^>]+src=["']([^"']+)["']/i)
      if (m) {
        const a = await fetch(new URL(m[1], r.url), { method: 'GET', headers: { Origin: 'https://limintso-exibicao.vercel.app' }, signal: ctrl.signal })
        moduleCors = a.headers.get('access-control-allow-origin') || 'em falta'
      }
    } catch { /* ignorar */ }
    return res.status(200).json({ ok: r.ok, status: r.status, finalUrl: r.url, moduleCors, ...verdict })
  } catch (e) {
    return res.status(200).json({ ok: false, status: 0, error: e.name === 'AbortError' ? 'Tempo esgotado' : String(e.message || e), embeddable: false })
  } finally {
    clearTimeout(timer)
  }
}
