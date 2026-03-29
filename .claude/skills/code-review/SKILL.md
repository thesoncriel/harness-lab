---
name: code-review
description: Reviews code for best practices and potential issues.
  Use when reviewing code, checking PRs, or analyzing code quality.
---

# 코드 리뷰 절차

## 1단계: 변경 범위 파악
- git diff --staged 또는 git diff를 실행하여 변경된 파일 확인
- 각 파일의 변경 라인 수 확인
- 관련된 테스트 파일 존재 여부 확인

## 2단계: 품질 체크리스트
- 함수가 단일 책임 원칙을 따르는가?
- 에러 처리가 적절한가?
- 하드코딩된 값이 없는가?
- 중복 코드가 없는가?

## 3단계: 보안 체크
- SQL 인젝션 가능성은?
- XSS 취약점은?
- 민감 정보(API 키 등)가 노출되지 않는가?

## 4단계: 결과 보고
다음 형식으로 보고:
- 전체 평가: 통과 / 조건부 통과 / 거부
- 발견된 이슈: N건
- 이슈별: 파일명, 라인번호, 설명, 권장 수정안