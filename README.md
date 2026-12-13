# Raízes Agência Digital — Landing page (React + Vite)

Site institucional da Raízes, com o ecossistema Limïntso e Limïntso Photography.

## O que já funciona

- Menu fixo que marca a secção em que a pessoa está. No telemóvel abre um menu em ecrã inteiro.
- Animações suaves quando cada secção aparece no ecrã. Desligam-se se o sistema pedir menos movimento.
- Os links do menu fazem um scroll suave até cada secção.
- **Formulário de contacto → WhatsApp.** Valida o nome e a mensagem e abre o WhatsApp com tudo já preenchido.
- **Botão flutuante "Fale connosco".** Abre as opções WhatsApp, Ligar e E-mail.
- **Botão de voltar ao topo.** Aparece depois de descer a página e tem um anel com o progresso do scroll.
- Galeria com as fotos ampliadas (setas ← → do teclado e Esc).
- Site responsivo: computador, tablet e telemóvel.

## Alterar contactos e textos

| O quê | Ficheiro |
|---|---|
| Número de WhatsApp, telefone, e-mail, website | `src/config.js` |
| Textos em português / inglês | `src/i18n/pt.js` e `src/i18n/en.js` |
| Ícones e cores dos serviços | `src/data/content.js` |
| Fotos e logótipos | `src/assets/` (substitua mantendo o mesmo nome) |
| Cores e estilos | `src/styles.css` (variáveis no topo) |

## Correr no computador

Precisa do [Node.js](https://nodejs.org) 18 ou mais recente.

```bash
npm install
npm run dev        # abre em http://localhost:5173
```

## Publicar na Vercel (teste)

1. Ponha esta pasta num repositório do GitHub.
2. Em vercel.com → **Add New → Project** → escolha o repositório.
3. A Vercel reconhece o Vite sozinha (Build: `npm run build`, Output: `dist`). Clique em **Deploy**.

Outra forma, pelo terminal: `npm i -g vercel` e depois `vercel` dentro desta pasta.

## Publicar no cPanel

1. No computador, corra `npm run build`. É criada a pasta `dist/`.
   (O ficheiro `raizes-cpanel-upload.zip`, enviado à parte, já traz este build pronto.)
2. No cPanel abra o **Gestor de Ficheiros** → `public_html` (ou a pasta do domínio/subdomínio).
3. Carregue o **conteúdo** da pasta `dist/` (não a pasta em si): `index.html`, `assets/`, `favicon.svg` e `.htaccess`.
   Se carregar o zip, use **Extrair** no próprio cPanel.
4. Active a opção "Mostrar ficheiros ocultos" para confirmar que o `.htaccess` ficou lá. Este ficheiro força o HTTPS e activa a cache.

O site funciona também numa subpasta (por exemplo `dominio.co.mz/site/`), porque o build usa caminhos relativos.
