# Estado do trabalho

Atualizado em 2026-12-03 por Claude, depois da primeira versão da galeria.

## Objetivo

Criar um projeto novo neste repositório agregando recursos e reaproveitando os visuais de `fmea-vivo` e `ci-confiabilidade-inteligente`.

## Tarefas

<!-- só o que o Herri pediu; cada linha com a origem -->

- [ ] Herri revisar a primeira versão da galeria (prévia https://claude.ai/artifact/U9q5tpb6wzNritr7qgMBiq) e dizer o que trocar. Origem: pedido do Herri em 2026-12-03, "vamos pela galeria".
- [ ] Herri revisar e juntar ao main o PR da galeria (branch `claude/project-thread-axewcp`).
- [ ] Escolher qual identidade visual é a base: `fmea-vivo/design/tokens.css` (IBM Plex Sans, azul #2350c8) ou `ci-confiabilidade-inteligente/apps/web` (Next 15.5, navy #1B2A4A). Origem: pedido do Herri em 2026-12-03, ainda sem resposta.

## Decisões

<!-- data, decisão, origem -->

- 2026-12-03: retomada após compactação por `CLAUDE.md` mais `ESTADO.md` mais hooks `PreCompact` e `SessionStart`. Origem: pedido do Herri em 2026-12-03.

- 2026-12-03: o projeto novo começa pela galeria de microinterações, em `galeria/` com Vite, React e TypeScript. Origem: mensagem do Herri "vamos pela galeria".
- 2026-12-03: enviar a branch e abrir PR da galeria. Origem: Herri escolheu "Enviar e abrir PR" no cartão de decisão.
- 2026-12-03: a galeria usa provisoriamente o tema escuro de `fmea-vivo/design/tokens.css`, por palpite de Claude, até o Herri escolher a base visual. Origem: `galeria/src/estilos/tokens.css`.

## Feito

<!-- tarefa, prova (commit ou arquivo) -->

- `CLAUDE.md`, `ESTADO.md` e `.claude/` com os hooks de compactação. Prova: primeiro commit deste repositório.

- Galeria com 12 microinterações, build sem erro, testada no Chromium em 1280 px e 390 px. Prova: commit 4f5d2a9 e a pasta `galeria/`.

## Próximo passo

Esperar a revisão do Herri sobre a galeria e o PR.

## Não verificado

<!-- o que apareceu em resumo ou suposição e ainda não foi conferido -->

- A prévia publicada no claude.ai não foi aberta por Claude; a mesma build foi testada só no navegador do container.
- Não testei em Safari nem em celular de verdade.
