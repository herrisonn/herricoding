# Galeria de microinterações

Criada em 2026-12-03: 48 microinterações originais em 7 áreas em cartões escuros, inspiradas no vídeo "UI/UX Studio" que o Herri trouxe do LinkedIn, sem copiar nomes, desenho ou código de lá.

## Como abrir

```bash
cd galeria
npm install
npm run dev        # abre em http://localhost:5173
npm run build      # gera a pasta dist/ para publicar
```

## Onde mexer

- `src/estilos/tokens.css`: cores, fontes, espaços e tempos de animação. Vêm do tema escuro de `fmea-vivo/design/tokens.css`; o que é novo está comentado.
- `src/interacoes/`: as 12 da área Base, um arquivo `.tsx` por interação, com estilos em `interacoes.css`.
- `src/interacoes/<area>/index.tsx`: as 6 de cada área (manutencao, confiabilidade, automacao, producao, comercial, marketing), com estilos em `areas.css`.
- `src/interacoes/comum/util.tsx`: odômetro, anel de progresso e outros pedaços reaproveitados.
- `src/interacoes/index.ts`: a lista que monta a grade e as categorias. Uma interação nova é um componente mais uma linha nessa lista.
- O filtro por área fica no endereço: `#manutencao`, `#producao` e assim por diante.

## As 48 interações

- Base: botão magnético, curtir, alternar tema, seletor segmentado, avaliação, quantidade, etiqueta inclinável, salvar com aviso, carregando, barras de som, enviar arquivo, sinal vital.
- Manutenção: deslizar para fechar OS, checklist de inspeção, prioridade da OS, horímetro, segurar para bloquear, reservar peça.
- Confiabilidade: medidor de MTBF, curva da banheira, saúde do ativo, calculadora de NPR, disponibilidade, mapa de calor de falhas.
- Automação: lógica ladder, esteira, válvula, nível do tanque, botão de emergência, sinaleiro.
- Produção: anéis de OEE, contador de peças, andon, takt time, kanban, produção por hora.
- Comercial: funil de vendas, meta do mês, copiar cupom, plano mensal ou anual, etapas da proposta, calculadora de desconto.
- Marketing: notificações de campanha, seguidores, teste A/B, compartilhar, contagem regressiva, newsletter.

Todas funcionam com teclado e respeitam a opção do sistema de reduzir movimento.

## Dados

Todos os textos e números de exemplo (Bomba B-201, OS 1042, Compressor C-02, cupom PARADAZERO15, metas e preços) são sintéticos.
