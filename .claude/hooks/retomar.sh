#!/usr/bin/env bash
# SessionStart (compact, resume): reinjeta o estado verificável do trabalho.
# A saída padrão entra no contexto do Claude.
cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0
cat > /dev/null

echo "Retomada automática. Fonte da verdade: ESTADO.md e o git, não o resumo."
echo

if [ -f ESTADO.md ]; then
  cat ESTADO.md
  ts_estado=$(git log -1 --format=%ct -- ESTADO.md 2>/dev/null)
  ts_ultimo=$(git log -1 --format=%ct 2>/dev/null)
  if [ -n "$ts_estado" ] && [ -n "$ts_ultimo" ] && [ "$ts_ultimo" -gt "$ts_estado" ] && git diff --quiet -- ESTADO.md 2>/dev/null; then
    echo
    echo "AVISO: houve commit depois da última mudança em ESTADO.md. Confira se o estado está atrasado antes de seguir."
  fi
else
  echo "AVISO: ESTADO.md não existe. Pergunte ao Herri qual é a tarefa antes de agir."
fi

echo
echo "## Repositório agora"
echo
echo "Branch: $(git branch --show-current 2>/dev/null)"
git log --oneline -5 2>/dev/null
git status --short 2>/dev/null | head -20

if [ -f .claude/estado/ultimo-compact.md ]; then
  echo
  echo "Retrato do git antes da última compactação em .claude/estado/ultimo-compact.md."
fi
exit 0
