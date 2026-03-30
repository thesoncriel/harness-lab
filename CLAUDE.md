# 프로젝트: 할일 관리 앱

## 기술 스택
- Backend: Node.js + Express
- Frontend: React
- Database: SQLite
- 테스트: Jest(BE), Vitest(FE)
- 언어: TypeScript

## 코딩 규칙
- 함수명은 camelCase 사용
- 모든 함수에 JSDoc 주석 필수
- 에러 처리시 try-catch 필수
- console.log 대신 별도 logger 모듈 사용

## 디렉토리 구조
```
src/
  ├── api/        # Express 라우트
  ├── models/     # 데이터 모델
  ├── services/   # 비즈니스 로직
  └── utils/      # 유틸리티 함수
```

## 빌드 & 테스트
- 서버 시작: npm run dev
- 테스트 실행: npm test
- 린트 검사: npm run lint

## 세션 시작 프로토콜 (매 세션 시작 시 반드시 수행)

1. claude-progress.txt를 읽고 현재 상태를 파악
2. git log --oneline -10으로 최근 커밋 확인
3. feature-requirements.json에서 다음 작업 대상 확인
4. 기존 테스트 실행하여 현재 코드 상태 확인
5. 위 결과를 바탕으로 이번 세션의 작업 계획 수립

## 세션 종료 프로토콜 (작업 마무리 시 반드시 수행)

1. 모든 변경사항을 의미 있는 메시지로 git commit
2. claude-progress.txt 업데이트 (완료 항목, 다음 작업, 이슈)
3. feature-requirements.json의 status 업데이트
4. 전체 테스트 실행하여 회귀 버그 없음 확인