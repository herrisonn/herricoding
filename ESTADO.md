# Estado do trabalho

Atualizado em 2026-12-03 por Claude, ao começar a expansão da galeria por área.

## Objetivo

Criar um projeto novo neste repositório agregando recursos e reaproveitando os visuais de `fmea-vivo` e `ci-confiabilidade-inteligente`.

## Tarefas

<!-- só o que o Herri pediu; cada linha com a origem -->

- [ ] Adicionar à galeria o máximo de microinterações voltadas a manutenção, confiabilidade, automação, produção, comercial e marketing, organizadas por categoria. Plano: 6 por área, 36 novas, total 48. Origem: Herri em 2026-12-03, "traga todas que conseguir... Manda brasa".
- [ ] Escolher qual identidade visual é a base: `fmea-vivo/design/tokens.css` (IBM Plex Sans, azul #2350c8) ou `ci-confiabilidade-inteligente/apps/web` (Next 15.5, navy #1B2A4A). Origem: pedido do Herri em 2026-12-03, ainda sem resposta.

## Decisões

<!-- data, decisão, origem -->

- 2026-12-03: retomada após compactação por `CLAUDE.md` mais `ESTADO.md` mais hooks `PreCompact` e `SessionStart`. Origem: pedido do Herri em 2026-12-03.

- 2026-12-03: o projeto novo começa pela galeria de microinterações, em `galeria/` com Vite, React e TypeScript. Origem: mensagem do Herri "vamos pela galeria".
- 2026-12-03: enviar a branch e abrir PR da galeria. Origem: Herri escolheu "Enviar e abrir PR" no cartão de decisão.
- 2026-12-03: Herri aprovou a primeira versão da galeria ("muito bom, gostei e ja aprovei"); PR 2 juntado ao main.
- 2026-12-03: a galeria usa provisoriamente o tema escuro de `fmea-vivo/design/tokens.css`, por palpite de Claude, até o Herri escolher a base visual. Origem: `galeria/src/estilos/tokens.css`.

## Feito

<!-- tarefa, prova (commit ou arquivo) -->

- `CLAUDE.md`, `ESTADO.md` e `.claude/` com os hooks de compactação. Prova: primeiro commit deste repositório.

- Galeria com 12 microinterações, build sem erro, testada no Chromium em 1280 px e 390 px. Prova: commit 4f5d2a9, juntado ao main pelo PR 2.

## Próximo passo

Construir as 36 novas em `galeria/src/interacoes/<area>/`, filtro por categoria, testar, atualizar a prévia e abrir PR (fluxo de PR já autorizado).

## Não verificado

<!-- o que apareceu em resumo ou suposição e ainda não foi conferido -->

- A prévia publicada no claude.ai não foi aberta por Claude; a mesma build foi testada só no navegador do container.
- Não testei em Safari nem em celular de verdade.
