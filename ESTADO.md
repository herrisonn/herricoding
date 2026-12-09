# Estado do trabalho

Atualizado em 2026-12-09 por Claude, depois da segunda versão do portfólio.

## Objetivo

Criar um projeto novo neste repositório agregando recursos e reaproveitando os visuais de `fmea-vivo` e `ci-confiabilidade-inteligente`.

## Tarefas

<!-- só o que o Herri pediu; cada linha com a origem -->

- [ ] Herri revisar o portfólio animado e passar o LinkedIn. Origem: PR do portfólio.
- [ ] Escolher qual identidade visual é a base: `fmea-vivo/design/tokens.css` (IBM Plex Sans, azul #2350c8) ou `ci-confiabilidade-inteligente/apps/web` (Next 15.5, navy #1B2A4A). Origem: pedido do Herri em 2026-12-03, ainda sem resposta.

## Decisões

- 2026-12-09: portfólio sem "aberto a vagas", sem avisos de dado fictício e sem tom de ataque a processo manual; nome exibido Herrison Barros (Herri é apelido). Origem: mensagens do Herri em 2026-12-09 11:22 e 11:23.

- 2026-12-09: portfólio em Vite, TypeScript, GSAP e Lenis, sem React, paleta da galeria mais âmbar #f0b54a no papel do dourado do vídeo. ROR aparece só como desenho e números de processo, sem print, porque o Herri rejeitou a vitrine HTML do ROR em 2026-12-04. Origem: decisão de Claude, a confirmar com o Herri.

<!-- data, decisão, origem -->

- 2026-12-03: retomada após compactação por `CLAUDE.md` mais `ESTADO.md` mais hooks `PreCompact` e `SessionStart`. Origem: pedido do Herri em 2026-12-03.

- 2026-12-03: o projeto novo começa pela galeria de microinterações, em `galeria/` com Vite, React e TypeScript. Origem: mensagem do Herri "vamos pela galeria".
- 2026-12-03: enviar a branch e abrir PR da galeria. Origem: Herri escolheu "Enviar e abrir PR" no cartão de decisão.
- 2026-12-03: Herri aprovou a primeira versão da galeria ("muito bom, gostei e ja aprovei"); PR 2 juntado ao main.
- 2026-12-03: galeria organizada em 7 áreas (base mais as 6 pedidas pelo Herri), 6 interações por área nova, celular em 1 coluna. Origem: pedido do Herri "traga todas que conseguir" e `galeria/src/interacoes/index.ts`.
- 2026-12-03: a galeria usa provisoriamente o tema escuro de `fmea-vivo/design/tokens.css`, por palpite de Claude, até o Herri escolher a base visual. Origem: `galeria/src/estilos/tokens.css`.

## Feito

<!-- tarefa, prova (commit ou arquivo) -->

- `CLAUDE.md`, `ESTADO.md` e `.claude/` com os hooks de compactação. Prova: primeiro commit deste repositório.

- Galeria com 12 microinterações, build sem erro, testada no Chromium em 1280 px e 390 px. Prova: commit 4f5d2a9, juntado ao main pelo PR 2.
- 36 interações novas em 6 áreas com filtro por área, build sem erro, cliques testados no Chromium em 1280 px e 390 px sem erro no console. Prova: `galeria/src/interacoes/<area>/` e o commit da expansão. Prévia versão 2 no mesmo link.

- PR 3 das 48 interações juntado ao main. Prova: commit 32598cc em origin/main.

- Portfólio animado com 7 cenas, build sem erro, testado no Chromium em 1440 px e 390 px sem erro no console. Prova: `portfolio/` e vídeo em `/mnt/project-files/portfolio-animado/`.

## Próximo passo

Esperar a revisão do Herri sobre o portfólio e o PR.

## Não verificado

<!-- o que apareceu em resumo ou suposição e ainda não foi conferido -->

- A prévia publicada no claude.ai não foi aberta por Claude; a mesma build foi testada só no navegador do container.
- Não testei em Safari nem em celular de verdade.
- O arrastar do "Deslizar para fechar OS" e o "Segurar para bloquear" foram testados com mouse simulado, não com toque.
