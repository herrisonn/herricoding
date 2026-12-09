# Estado do trabalho

Atualizado em 2026-12-09 por Claude, ao reformular o perfil do GitHub.

## Objetivo

Criar um projeto novo neste repositório agregando recursos e reaproveitando os visuais de `fmea-vivo` e `ci-confiabilidade-inteligente`.

## Tarefas

<!-- só o que o Herri pediu; cada linha com a origem -->

- [ ] Herri passar o endereço do LinkedIn para o portfólio e o perfil. Origem: PR do portfólio e pedido do perfil em 2026-12-09.
- [ ] Herri ligar o GitHub Pages (Settings, Pages, Source: GitHub Actions) e ajustar descrição, tópicos, branch padrão main e visibilidade dos repositórios antigos; o proxy desta sessão recusa escrita em configurações. Origem: Herri escolheu "Aplicar tudo" em 2026-12-09.
- [ ] Escolher qual identidade visual é a base: `fmea-vivo/design/tokens.css` (IBM Plex Sans, azul #2350c8) ou `ci-confiabilidade-inteligente/apps/web` (Next 15.5, navy #1B2A4A). Origem: pedido do Herri em 2026-12-03, ainda sem resposta.

## Decisões

- 2026-12-09: perfil do GitHub reformulado; PR 4 (painel) e PR 5 (portfólio) juntados ao main, README na raiz e site no GitHub Pages com portfólio, galeria e painel. Origem: Herri escolheu "Aplicar tudo" no cartão em 2026-12-09.

- 2026-12-09: portfólio sem "aberto a vagas", sem avisos de dado fictício e sem tom de ataque a processo manual; nome exibido Herrison Barros (Herri é apelido). Origem: mensagens do Herri em 2026-12-09 11:22 e 11:23.

- 2026-12-09: portfólio em Vite, TypeScript, GSAP e Lenis, sem React, paleta da galeria mais âmbar #f0b54a no papel do dourado do vídeo. ROR aparece só como desenho e números de processo, sem print, porque o Herri rejeitou a vitrine HTML do ROR em 2026-12-04. Origem: decisão de Claude, a confirmar com o Herri.

<!-- data, decisão, origem -->

- 2026-12-03: retomada após compactação por `CLAUDE.md` mais `ESTADO.md` mais hooks `PreCompact` e `SessionStart`. Origem: pedido do Herri em 2026-12-03.

- 2026-12-03: o projeto novo começa pela galeria de microinterações, em `galeria/` com Vite, React e TypeScript. Origem: mensagem do Herri "vamos pela galeria".
- 2026-12-03: enviar a branch e abrir PR da galeria. Origem: Herri escolheu "Enviar e abrir PR" no cartão de decisão.
- 2026-12-03: Herri aprovou a primeira versão da galeria ("muito bom, gostei e ja aprovei"); PR 2 juntado ao main.
- 2026-12-03: galeria organizada em 7 áreas (base mais as 6 pedidas pelo Herri), 6 interações por área nova, celular em 1 coluna. Origem: pedido do Herri "traga todas que conseguir" e `galeria/src/interacoes/index.ts`.
- 2026-12-03: painel de manutenção com 4 telas (Visão geral, Ordens de serviço, Equipamentos, Confiabilidade), em `painel/`. Origem: Herri escolheu "Seguir com as 4 telas" no cartão.
- 2026-12-03: dados do painel recortados do gerador fictício do Power BI do Herri (Portfolio_BI_Confiabilidade, plantas Prisma, Jequitibá e Pioneira, escolhidas porque têm equipamentos em alarme e crítico, data-base 30/09/2026); regras de MTBF, MTTR e disponibilidade do README dele; OS derivadas de falhas e achados. Origem: mensagem do Herri pedindo para buscar os registros do Power BI.
- 2026-12-04: enviar a branch do painel e abrir PR. Origem: Herri escolheu "Enviar e abrir PR" no cartão.
- 2026-12-03: a galeria usa provisoriamente o tema escuro de `fmea-vivo/design/tokens.css`, por palpite de Claude, até o Herri escolher a base visual. Origem: `galeria/src/estilos/tokens.css`.

## Feito

- PR 4 do painel juntado ao main em 2026-12-09. Prova: origin/main.

<!-- tarefa, prova (commit ou arquivo) -->

- `CLAUDE.md`, `ESTADO.md` e `.claude/` com os hooks de compactação. Prova: primeiro commit deste repositório.

- Galeria com 12 microinterações, build sem erro, testada no Chromium em 1280 px e 390 px. Prova: commit 4f5d2a9, juntado ao main pelo PR 2.
- 36 interações novas em 6 áreas com filtro por área, build sem erro, cliques testados no Chromium em 1280 px e 390 px sem erro no console. Prova: commit 62408c1, juntado ao main pelo PR 3 (merge 32598cc).

- Painel de manutenção com 4 telas, build sem erro, testado no Chromium em 1440 px e 390 px sem erro no console, fluxo de fechar OS testado. Prova: commit 0ec7e46. Prévia: https://claude.ai/artifact/4xDzSjhJBEAKq6jaeNrhy6.

- PR 3 das 48 interações juntado ao main. Prova: commit 32598cc em origin/main.

- Portfólio animado com 7 cenas, build sem erro, testado no Chromium em 1440 px e 390 px sem erro no console. Prova: `portfolio/` e vídeo em `/mnt/project-files/portfolio-animado/`.

## Próximo passo

Esperar o Herri fazer os ajustes de configuração do passo a passo do perfil.

## Não verificado

- Painel: não testei em Safari nem com toque real; a prévia publicada não foi aberta por Claude.

<!-- o que apareceu em resumo ou suposição e ainda não foi conferido -->

- A prévia publicada no claude.ai não foi aberta por Claude; a mesma build foi testada só no navegador do container.
- Não testei em Safari nem em celular de verdade.
- O arrastar do "Deslizar para fechar OS" e o "Segurar para bloquear" foram testados com mouse simulado, não com toque.
