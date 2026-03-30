#!/bin/bash
echo "=== 완료 기준 검증 ==="
PASS=true

echo -n "테스트 통과: "
if npm test --silent 2>/dev/null; then echo "OK"; else echo "FAIL"; PASS=false; fi

echo -n "린트 통과: "
if npm run lint --silent 2>/dev/null; then echo "OK"; else echo "FAIL"; PASS=false; fi

echo -n "빌드 성공: "
if npm run build --silent 2>/dev/null; then echo "OK"; else echo "FAIL"; PASS=false; fi

echo -n "깨끗한 git 상태: "
if [ -z "$(git status --porcelain)" ]; then echo "OK"; else echo "FAIL"; PASS=false; fi

echo ""
if $PASS; then
  echo "완료 기준 충족!"
  exit 0
else
  echo "완료 기준 미충족 — 위 항목을 수정하세요"
  exit 1
fi