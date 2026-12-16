#!/usr/bin/env bash
# UserPromptSubmit hook: appends every prompt, verbatim and in chronological
# order, to docs/PROMPTS_LOG.md. That log is the source for the "prompts"
# section of AI_PROCESS.md required by the Trycore technical challenge.
#
# It must never block or alter the prompt: no stdout, always exit 0.

set -u

PROJECT_DIR="${CLAUDE_PROJECT_DIR:-$(pwd)}"
LOG_FILE="$PROJECT_DIR/docs/PROMPTS_LOG.md"
FENCE='~~~~'

payload="$(cat)"
prompt="$(printf '%s' "$payload" | jq -r '.prompt // empty' 2>/dev/null)"
session_id="$(printf '%s' "$payload" | jq -r '.session_id // "unknown"' 2>/dev/null)"

[ -z "$prompt" ] && exit 0

mkdir -p "$(dirname "$LOG_FILE")" || exit 0

if [ ! -f "$LOG_FILE" ]; then
  {
    printf '# Prompts log\n\n'
    printf 'Prompts enviados a Claude Code, copiados textualmente y en orden cronológico.\n'
    printf 'Este archivo lo genera automáticamente el hook `.claude/hooks/save-prompt.sh`; no se edita a mano.\n'
  } > "$LOG_FILE" || exit 0
fi

entry_number=$(( $(grep -c '^## Prompt ' "$LOG_FILE") + 1 ))
timestamp="$(date '+%Y-%m-%d %H:%M:%S %z')"

{
  printf '\n## Prompt %s — %s\n\n' "$entry_number" "$timestamp"
  printf 'Sesión: `%s`\n\n' "$session_id"
  printf '%s\n%s\n%s\n' "$FENCE" "$prompt" "$FENCE"
} >> "$LOG_FILE"

exit 0
