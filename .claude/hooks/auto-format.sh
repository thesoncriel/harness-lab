#!/bin/bash
INPUT=$(cat)
FILE_PATH=$(echo "$INPUT" | jq -r '.tool_input.file_path // .tool_input.path // ""')

# JavaScript/TypeScript 파일이면 prettier 실행
if echo "$FILE_PATH" | grep -qE '\.(js|ts|jsx|tsx)$'; then
  npx prettier --write "$FILE_PATH" 2>/dev/null
fi

exit 0