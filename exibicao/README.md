# Limïntso — Exibição automática de convites

Página única que mostra 5 convites Limïntso em sequência num ecrã desktop / TV (16:9).

- Cada convite fica **90 segundos**: começa na capa (abre-a sozinho se houver botão "Abrir convite"), desce suavemente até ao fim na versão desktop e, depois passa ao seguinte com fade, e após o 5.º volta ao 1.º, sem parar.
- O convite seguinte é carregado antes da troca, para não haver atrasos.
- Se um convite estiver em baixo ou não puder ser mostrado num iframe, o erro fica registado na consola e a apresentação avança.
- **Ecrã inteiro:** duplo clique ou tecla **F**. O cursor esconde-se sozinho.

## Trocar os convites
Edite a lista `CONVITES` no topo do `<script>` em `index.html` (só os links). O tempo está em `DURACAO`.

## Ficheiros
- `index.html` — a apresentação (sem dependências).
- `api/page.js` — serve o HTML do convite por este domínio (com `<base href>` para o site original), o que permite à apresentação percorrer o convite com scroll automático, como no telemóvel.
- `api/check.js` — função da Vercel que verifica no servidor se cada link responde e se permite iframe (só aceita domínios Limïntso).
- `vercel.json` — configuração da Vercel.
