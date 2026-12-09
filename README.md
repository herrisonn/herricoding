# herricoding

Trabalhos de Herrison Barros em BI, confiabilidade e automação, do dado à tela.

O site fica em [herrisonn.github.io/herricoding](https://herrisonn.github.io/herricoding/).

| Pasta | O que é | Ver no site | Feito com |
| --- | --- | --- | --- |
| [portfolio](portfolio) | Portfólio em 7 cenas: o desafio, os números, os projetos e o método | [abrir](https://herrisonn.github.io/herricoding/) | TypeScript, GSAP, Lenis |
| [painel](painel) | Painel de manutenção com 4 telas: visão geral, ordens de serviço, equipamentos e confiabilidade com Weibull | [abrir](https://herrisonn.github.io/herricoding/painel/) | React, TypeScript |
| [galeria](galeria) | 48 microinterações em 7 áreas, testáveis com mouse e teclado | [abrir](https://herrisonn.github.io/herricoding/galeria/) | React, CSS |

## Rodar no computador

Cada pasta é um projeto Vite independente. Com Node 22:

```bash
cd portfolio   # ou painel, ou galeria
npm ci
npm run dev
```

## Publicação

O workflow [site.yml](.github/workflows/site.yml) constrói as 3 pastas a cada envio para `main` e publica o portfólio na raiz do GitHub Pages, com o painel e a galeria em subpastas.
