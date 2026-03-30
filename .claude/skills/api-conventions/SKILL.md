---
name: api-conventions
description: API design patterns for this codebase. Use when writing
  API endpoints, creating routes, or designing request/response formats.
---

When writing API endpoints:
- Use RESTful naming conventions
- URL은 소문자 복수형 명사: /api/users, /api/todos
- 동사 사용 금지: /api/getUsers (X) → /api/users (O)
- Return consistent error formats
- Include request validation

## 응답 형식
모든 API 응답은 success, data, error, meta 필드를 포함하는
통일된 JSON 구조를 사용합니다.

## HTTP 상태 코드
- 200: 성공
- 201: 생성 완료
- 400: 잘못된 요청 (입력 검증 실패)
- 401: 인증 필요
- 403: 권한 없음
- 404: 리소스 없음
- 500: 서버 에러

## 구현 순서
1. 라우트 정의 (routes/)
2. 입력 검증 미들웨어 작성 (validators/)
3. 서비스 로직 구현 (services/)
4. 테스트 작성 (tests/)