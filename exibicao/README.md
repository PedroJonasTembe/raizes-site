# Limïntso — Exibição automática de convites

Página única que mostra os convites Limïntso em sequência num ecrã desktop / TV (16:9),
como se alguém estivesse a percorrê-los: capa → abre o envelope (se houver botão "Abrir convite")
→ desce suavemente até ao fim → passa ao seguinte com fade. Depois do último, recomeça.

- Cada convite: **90 s** (`duracaoSegundos` em `convites.json`).
- O seguinte é carregado ~25 s antes da troca.
- Convite em baixo → erro registado na consola e a apresentação avança.
- **Ecrã inteiro:** duplo clique ou tecla **F**. O cursor esconde-se sozinho.

## Trocar os convites
Edite `convites.json`: cada convite tem `url` (link original) e `espelho` (um dos domínios
`limintso-tv1` … `limintso-tv5.vercel.app`, já ligados a este projecto). Para mudar um convite,
troque só o `url`. Para um 6.º convite: acrescente o domínio `limintso-tv6.vercel.app` ao projecto
na Vercel e a regra correspondente em `vercel.json`.

## Como funciona
- `index.html` — a apresentação (sem dependências).
- `api/proxy.js` — espelho de cada convite no seu domínio `limintso-tvN`. Assim os ficheiros do
  convite ficam no mesmo domínio (o convite funciona igual) e recebe um pequeno script que permite
  à apresentação abrir a capa e fazer o scroll. Se o espelho falhar, mostra-se o link original.
- `api/check.js` — verifica no servidor se cada link responde e pode ser mostrado.
- `vercel.json` — liga cada domínio `limintso-tvN` ao espelho correspondente.
