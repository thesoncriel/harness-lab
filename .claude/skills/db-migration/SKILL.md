---
name: db-migration
description: Database migration management. Use when creating,
  running, or rolling back database migrations.
---

# 데이터베이스 마이그레이션

상세 스키마 규칙은 이 Skill의 docs/schema-rules.md를 참고하세요.
롤백 절차는 docs/rollback-guide.md를 참고하세요.

## 기본 절차
1. 마이그레이션 파일 생성
2. 스키마 변경 작성 (docs/schema-rules.md의 규칙을 따를 것)
3. 테스트 DB에서 실행
4. 테스트 실행으로 검증
5. 프로덕션 적용