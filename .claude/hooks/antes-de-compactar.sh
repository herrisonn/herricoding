#!/usr/bin/env bash
# PreCompact: grava um retrato determinístico do repositório e orienta o resumo.
# A saída padrão vira instrução para o resumo da compactação.
cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0
entrada=$(cat)
gatilho=$(printf '%s' "$entrada" | grep -o '"trigger"[[:space:]]*:[[:space:]]*"[a-z]*"' | grep -o '"[a-z]*"$' | tr -d '"')
mkdir -p .claude/estado
{
  echo "# Retrato antes da compactação"
  echo
  echo "Data: $(date '+%Y-%m-%d %H:%M:%S %z'). Gatilho: ${gatilho:-desconhecido}."
  echo
  echo "## Branch"
  echo
  git branch --show-current 2>/dev/null || echo "(sem git)"
  echo
  echo "## Últimos commits"
  echo
  git log --oneline -10 2>/dev/null || echo "(nenhum commit)"
  echo
  echo "## Arquivos alterados sem commit"
  echo
  git status --short 2>/dev/null | head -40
} > .claude/estado/ultimo-compact.md

cat <<'TXT'
Instruções para este resumo:
- Copie literalmente os pedidos do Herri ainda não atendidos, com as palavras dele.
- Separe o que foi feito e verificado (com commit ou arquivo) do que foi só discutido.
- Não crie tarefas novas nem conclua nada que não foi confirmado.
- Termine dizendo que a fonte da verdade é ESTADO.md e o git, e que o resumo pode estar incompleto.
TXT
exit 0
