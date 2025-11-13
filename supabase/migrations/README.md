# Supabase 마이그레이션

이 폴더에는 realtime-qna 프로젝트의 데이터베이스 스키마 마이그레이션 파일이 포함되어 있습니다.

## 마이그레이션 실행 방법

### 옵션 1: Supabase Studio (웹 UI)

1. [Supabase Dashboard](https://supabase.com/dashboard) 접속
2. 프로젝트 선택
3. **SQL Editor** 메뉴로 이동
4. 각 마이그레이션 파일의 내용을 순서대로 복사하여 실행

### 옵션 2: Supabase CLI

```bash
# Supabase CLI 설치 (없는 경우)
npm install -g supabase

# 프로젝트 연결
supabase link --project-ref your-project-ref

# 마이그레이션 실행
supabase db push
```

## 마이그레이션 파일 순서

1. **20251112000001_create_sessions_table.sql**
   - Sessions 테이블 생성
   - 인덱스 추가

2. **20251112000002_create_questions_table.sql**
   - Questions 테이블 생성
   - question_status 열거형 타입
   - updated_at 자동 업데이트 트리거
   - 인덱스 추가

3. **20251112000003_create_votes_table.sql**
   - Votes 테이블 생성
   - 중복 투표 방지 제약 조건
   - 인덱스 추가

4. **20251112000004_setup_rls_policies.sql**
   - RLS(Row Level Security) 활성화
   - 읽기/쓰기 정책 설정
   - Realtime 활성화

## 데이터베이스 스키마

### sessions
- 세션 정보 저장
- 고유한 6자리 코드로 식별

### questions
- 세션별 질문 저장
- 상태: pending, answered, hidden, pinned
- 좋아요 수 추적

### votes
- 질문 투표 기록
- 중복 투표 방지 (unique constraint)

## RLS 정책

모든 테이블은 RLS가 활성화되어 있으며:
- **읽기**: 모든 사용자 가능 (숨김 질문 제외)
- **쓰기**: 모든 사용자 가능 (익명 사용자 포함)

## Realtime

모든 테이블의 변경사항이 실시간으로 클라이언트에 브로드캐스트됩니다.


