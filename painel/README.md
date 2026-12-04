# Painel de manutenção

Primeiro produto do herricoding: um painel de manutenção com 4 telas, feito com as peças da galeria (`../galeria`).

- **Visão geral:** OEE em anéis, MTBF, MTTR, falhas avisadas pela preditiva, OS abertas, andon das plantas, fila de decisão e OS que pedem atenção.
- **Ordens de serviço:** lista com filtros; a OS aberta tem prioridade clicável, checklist, reserva de peça e fecha deslizando (só depois do checklist).
- **Equipamentos:** cartões por criticidade A, B e C com saúde e preventiva; a ficha tem tendência com faixas de alarme e crítico, FMEA, bloqueio LOTO, falhas e OS.
- **Confiabilidade:** falhas por mês com e sem aviso, MTBF por tipo, mapa de calor por dia e turno, piores equipamentos e modos com maior RPN.

## Dados

`src/dados/dados.json` é um recorte fictício do gerador do Power BI CI Confiabilidade (plantas Prisma, Jequitibá e Pioneira, data-base 30/09/2026). As OS não existem na origem e são derivadas por `ferramentas/recortar_dados.py`. Desempenho e qualidade do OEE são simulados.

```bash
python ferramentas/recortar_dados.py <Portfolio_BI_Confiabilidade/dados> src/dados/dados.json
npm install
npm run dev
```
