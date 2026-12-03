# herricoding

Projeto novo do Herri que reaproveita recursos e visuais de `herrisonn/fmea-vivo` e `herrisonn/ci-confiabilidade-inteligente`. O estado do trabalho vive em [ESTADO.md](ESTADO.md), importado abaixo e reinjetado depois de cada compactação.

@ESTADO.md

## Regras do usuário

- Responder sempre em português do Brasil, inclusive em resumos técnicos.
- Escrita sem travessão, títulos em caixa de frase, cada frase com número, nome ou decisão.
- Decisões ao usuário com opções selecionáveis, recomendação primeiro.
- Só dado público ou sintético no repositório.

## Fonte da verdade depois de compactar

O resumo da compactação é uma pista, não um fato. Em caso de conflito, vale nesta ordem:

1. O que o Herri escreveu na conversa atual, depois da compactação.
2. `ESTADO.md`.
3. O repositório: `git log`, `git status` e os arquivos.
4. O resumo da compactação.

Regras para não inventar tarefa:

- Só chamar de tarefa o que está em `ESTADO.md` ou o que o Herri pediu na conversa atual. Ideia que apareceu só no resumo vai para "Não verificado", nunca para "Tarefas".
- Não dizer que algo está pronto, testado ou enviado sem ver no repositório (commit, arquivo, saída de teste). Se não deu para ver, escrever "não verifiquei".
- Se `ESTADO.md` e o repositório discordam, avisar o Herri e perguntar, sem escolher sozinho.
- Na primeira resposta depois de uma compactação, dizer em uma linha qual é o próximo passo segundo `ESTADO.md` antes de continuar.

## Manter ESTADO.md em dia

A compactação automática pode acontecer a qualquer momento e o hook de compactação não consegue escrever por você. Por isso:

- Atualizar `ESTADO.md` ao terminar cada passo, ao tomar uma decisão e antes de começar algo longo.
- Cada linha de decisão leva data e origem (mensagem do Herri, commit ou arquivo).
- Tarefa concluída sai de "Tarefas" e vira uma linha em "Feito", com o commit ou arquivo que prova.
- Manter o arquivo abaixo de 150 linhas; o histórico fica no git.

## Hooks deste repositório

- `PreCompact` roda `.claude/hooks/antes-de-compactar.sh`: grava um retrato do git em `.claude/estado/ultimo-compact.md` e passa ao resumo a instrução de preservar tarefas literais e não inventar novas.
- `SessionStart` com `compact` e `resume` roda `.claude/hooks/retomar.sh`: reinjeta `ESTADO.md`, o retrato do git e um aviso se `ESTADO.md` estiver mais velho que o último commit.
