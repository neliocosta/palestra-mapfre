# Palestra Mapfre: deck com enquete ao vivo

Site estático com os slides da palestra e uma enquete própria: a plateia lê um QR code, responde em poucas palavras no celular e as respostas aparecem ao vivo no slide seguinte.

A pasta é independente do resto do repositório: todos os caminhos são relativos, então ela pode ser publicada sozinha.

## Como publicar

1. **Planilha Google** (guarda as respostas)
   1. Crie uma planilha nova em sheets.new.
   2. Abra Extensões › Apps Script, apague o que estiver lá e cole o conteúdo de `apps-script.gs`.
   3. Clique em Implantar › Nova implantação, tipo "App da Web", com "Executar como: Eu" e "Quem pode acessar: Qualquer pessoa". Autorize quando o Google pedir.
   4. Copie o "URL do app da Web" (termina em `/exec`).
2. **`config.js`**: cole o endereço no campo `appsScriptUrl`.
3. **Hospedagem** (GitHub Pages, Netlify, Cloudflare Pages ou Vercel): publique esta pasta (`palestra-mapfre`) como diretório de saída, sem comando de build.
4. Abra o endereço publicado e confira o slide 3: o QR code já aponta para `responder.html` no mesmo endereço.

O endereço do App da Web é público por natureza e pode ficar no `config.js`. Se alterar o script depois, publique uma nova versão em Implantar › Gerenciar implantações (o endereço continua o mesmo).

## Na apresentação

- Setas do teclado avançam e voltam os slides.
- Slides 3 e 6 mostram o QR code e o contador de respostas; slides 4 e 7 mostram as respostas chegando.
- Respostas iguais são agrupadas e crescem (ex.: "Herói ×3").
- **Clique em uma resposta para escondê-la** do telão (vale até fechar a aba).
- O deck só consulta as respostas enquanto um slide da enquete está aberto, a cada 2 segundos.

## Depois de um ensaio

Troque o texto de `sessao` no `config.js` (ex.: de `mapfre` para `mapfre-dia`) e publique de novo: o telão começa zerado. As respostas antigas continuam na aba `respostas` da planilha; para apagá-las, exclua as linhas (mantenha o cabeçalho) e recarregue o deck.

## O que precisa de internet

- A enquete (celulares da plateia e o computador da apresentação).
- As fontes dos slides (Google Fonts). Sem internet os slides abrem com fontes substitutas.

React, ícones, imagens e vídeo estão dentro da pasta.

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | O deck (66 slides) |
| `responder.html` | Página que a plateia abre pelo QR code |
| `config.js` | Endereço do App da Web (Apps Script), nome da sessão |
| `enquete.js`, `enquete-deck.js` | Código da enquete |
| `apps-script.gs` | Script da planilha Google que grava e devolve as respostas |
| `support.js`, `deck-stage.js`, `image-slot.js`, `_ds/` | Runtime e design system vindos do projeto no Claude |
| `vendor/` | React 18.3.1 e qrcode-generator 1.4.4 (MIT) |
| `assets/icons/` | Ícones Font Awesome Free 6.5.2 (CC BY 4.0) |

## Limites conhecidos

- Faça um teste completo depois de configurar a planilha: envie uma resposta pelo celular e veja se ela aparece no slide.
- O Apps Script responde em 1 a 3 segundos, então as respostas demoram um pouco a aparecer no telão.
- Qualquer pessoa com o endereço pode enviar respostas enquanto a página estiver no ar. Não há filtro de palavras: a moderação é o clique para esconder.
- As respostas são anônimas; nenhum dado pessoal é pedido.
