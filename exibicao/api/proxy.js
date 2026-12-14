// Espelho de um convite num domínio próprio (limintso-tvN.vercel.app).
// Todas as páginas e ficheiros do convite passam por aqui, por isso ficam no mesmo domínio
// e o convite funciona igual ao original. No HTML é inserido um pequeno script que deixa a
// apresentação pedir ao convite para abrir a capa e descer suavemente até ao fim.
//
// Chamado pelas rewrites do vercel.json: /api/proxy?__n=<n.º do convite>&__p=<caminho>
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

let CACHE = null
function convites() {
  if (!CACHE) CACHE = JSON.parse(readFileSync(join(process.cwd(), 'convites.json'), 'utf8')).convites
  return CACHE
}

const AGENTE = `<script>(function(){if(window.parent===window)return;var P=window.parent;
function ok(){var b=document.body;return !!b&&((b.textContent||'').trim().length>10||document.images.length>0||!!document.querySelector('video,canvas,svg'))}
function alvo(){var se=document.scrollingElement||document.documentElement;if(se.scrollHeight-se.clientHeight>40)return se;var best=null,m=40;document.querySelectorAll('body *').forEach(function(n){var x=n.scrollHeight-n.clientHeight;if(x>m&&n.clientHeight>300){var o=getComputedStyle(n).overflowY;if(o==='auto'||o==='scroll'){best=n;m=x}}});return best||se}
var RX=/^(abrir( o)? convite|abrir|ver convite|entrar|open( invitation)?|toque para abrir|clique para abrir)$/i;
function abrir(){var c=document.querySelectorAll('button,a,[role="button"]');for(var i=0;i<c.length;i++){var b=c[i],t=(b.innerText||b.textContent||'').replace(/\\s+/g,' ').trim();if(t&&t.length<40&&RX.test(t)&&b.offsetParent!==null){b.click();return t}}return ''}
var run=0;
function play(d){var my=++run;try{document.documentElement.style.scrollBehavior='auto';if(document.body)document.body.style.scrollBehavior='auto'}catch(e){}alvo().scrollTop=0;
setTimeout(function(){if(my!==run)return;var t=abrir();P.postMessage({t:'lx:aberto',botao:t},'*');
setTimeout(function(){if(my!==run)return;var t0=performance.now();function step(now){if(my!==run)return;var a=alvo(),max=Math.max(0,a.scrollHeight-a.clientHeight),k=Math.min(1,(now-t0)/d.dur),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;a.scrollTop=Math.round(max*e);if(k<1)requestAnimationFrame(step)}requestAnimationFrame(step)},t?2500:d.capa/2)},d.capa/2)}
window.addEventListener('message',function(e){if(e.source!==P)return;var d=e.data||{};if(d.t==='lx:ping')P.postMessage({t:'lx:pong',ok:ok()},'*');else if(d.t==='lx:play')play(d);else if(d.t==='lx:stop')run++});
})();</script>`

const HOP = new Set(['content-encoding', 'content-length', 'transfer-encoding', 'connection', 'x-frame-options', 'content-security-policy', 'strict-transport-security', 'set-cookie'])

export default async function handler(req, res) {
  const n = parseInt(req.query.__n, 10)
  const conv = convites()[n - 1]
  if (!conv) return res.status(404).send('Convite não configurado')

  const origem = new URL(conv.url)
  const caminho = '/' + String(req.query.__p || '').replace(/^\/+/, '')
  const params = new URLSearchParams()
  for (const [k, v] of Object.entries(req.query)) {
    if (k === '__n' || k === '__p') continue
    for (const x of [].concat(v)) params.append(k, x)
  }
  const alvo = new URL(caminho + (params.toString() ? `?${params}` : ''), origem.origin)

  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), 25000)
  try {
    const r = await fetch(alvo, {
      method: req.method === 'HEAD' ? 'HEAD' : 'GET',
      redirect: 'follow',
      signal: ctrl.signal,
      headers: {
        'User-Agent': req.headers['user-agent'] || 'Mozilla/5.0',
        'Accept': req.headers['accept'] || '*/*',
        'Accept-Language': req.headers['accept-language'] || 'pt',
      },
    })

    for (const [k, v] of r.headers) if (!HOP.has(k.toLowerCase())) res.setHeader(k, v)
    const tipo = r.headers.get('content-type') || ''

    if (tipo.includes('text/html')) {
      let html = await r.text()
      // links absolutos para o site original passam a ser relativos (ficam neste espelho)
      const host = origem.host.replace(/\./g, '\\.')
      html = html.replace(new RegExp(`https?:(\\\\?/){2}${host}`, 'gi'), '')
      html = html.replace(/<meta[^>]+http-equiv=["']?content-security-policy["']?[^>]*>/gi, '')
      html = /<head[^>]*>/i.test(html) ? html.replace(/<head[^>]*>/i, m => m + AGENTE) : AGENTE + html
      res.setHeader('Content-Type', 'text/html; charset=utf-8')
      res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300')
      return res.status(r.status).send(html)
    }

    const buf = Buffer.from(await r.arrayBuffer())
    res.setHeader('Cache-Control', r.ok ? 'public, s-maxage=86400, stale-while-revalidate=604800' : 'no-store')
    return res.status(r.status).send(buf)
  } catch (e) {
    return res.status(504).send('Tempo esgotado ao carregar o convite')
  } finally {
    clearTimeout(timer)
  }
}
