#!/bin/bash
# stdin으로 JSON 컨텍스트를 받습니다
INPUT=$(cat)

# 수정하려는 파일 경로 추출
FILE_PATH=$(echo "$INPUT" | jq -r '.tool_input.file_path // .tool_input.path // ""')

# .env 파일이나 키 파일 수정 차단
if echo "$FILE_PATH" | grep -qE '\.(env|key|pem)$|credentials|secrets'; then
  echo "차단: 민감 파일($FILE_PATH)은 수정할 수 없습니다"
  exit 2   # ← exit 2 = 차단!
fi

exit 0