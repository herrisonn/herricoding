# Galeria de microinterações

Primeira versão, criada em 2026-12-03: 12 microinterações originais em cartões escuros, inspiradas no vídeo "UI/UX Studio" que o Herri trouxe do LinkedIn, sem copiar nomes, desenho ou código de lá.

## Como abrir

```bash
cd galeria
npm install
npm run dev        # abre em http://localhost:5173
npm run build      # gera a pasta dist/ para publicar
```

## Onde mexer

- `src/estilos/tokens.css`: cores, fontes, espaços e tempos de animação. Vêm do tema escuro de `fmea-vivo/design/tokens.css`; o que é novo está comentado.
- `src/interacoes/`: um arquivo `.tsx` por interação e um `interacoes.css` com um bloco por arquivo.
- `src/interacoes/index.ts`: a lista que monta a grade. Uma interação nova é um arquivo novo mais uma linha nessa lista.

## As 12 interações

Botão magnético, curtir, alternar tema, seletor segmentado, avaliação, quantidade, etiqueta inclinável, salvar com aviso, carregando, barras de som, enviar arquivo e sinal vital. Todas funcionam com teclado e respeitam a opção do sistema de reduzir movimento.

## Dados

Os textos de exemplo (Bomba B-201, OS 1042, relatorio.pdf) são sintéticos.
