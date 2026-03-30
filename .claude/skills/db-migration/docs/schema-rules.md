# 스키마 규칙
- 테이블명은 소문자 복수형 (users, todos)
- 모든 테이블에 id, created_at, updated_at 필수
- 외래키는 tablename_id 형식 (user_id)
- 인덱스 이름: idx_tablename_columnname