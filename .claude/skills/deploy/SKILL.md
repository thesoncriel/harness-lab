---
name: deploy
description: Deploy the application to production
disable-model-invocation: true
---

# 배포 절차

이 Skill은 반드시 /deploy 명령으로만 실행하세요.

## 배포 대상: $ARGUMENTS

1. 테스트 전체 실행: npm test
2. 린트 검사: npm run lint
3. 빌드: npm run build
4. 환경 변수 확인: .env.production 파일 존재 여부
5. 배포 실행: npm run deploy -- --env production
6. 배포 후 헬스체크: curl https://api.example.com/health
7. 결과 보고