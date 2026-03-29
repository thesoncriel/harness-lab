#!/bin/bash
INPUT=$(cat)
COMMAND=$(echo "$INPUT" | jq -r '.tool_input.command // ""')

if echo "$COMMAND" | grep -qE 'git\s+push.*--force|git\s+push.*main'; then
  echo "차단: main에 직접 push하거나 force push는 금지됩니다"
  exit 2
fi

exit 0