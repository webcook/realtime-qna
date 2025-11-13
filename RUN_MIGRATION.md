# 데이터베이스 마이그레이션 실행하기

## 방법 1: Supabase Studio에서 실행 (추천)

### 1. SQL Editor 열기
👉 https://supabase.com/dashboard
- 프로젝트 선택
- 좌측 메뉴에서 **SQL Editor** 클릭
- **New query** 버튼 클릭

### 2. 마이그레이션 파일 복사
```bash
# 터미널에서 실행 (macOS)
cat supabase/migrations/00_all_migrations.sql | pbcopy
```

### 3. SQL Editor에 붙여넣기
- 복사한 내용을 SQL Editor에 붙여넣기
- **Run** 버튼 (▶️) 클릭

### 4. 성공 확인
- 에러 없이 완료되면 성공
- 좌측 메뉴 **Table Editor**에서 테이블 확인:
  ✅ sessions
  ✅ questions
  ✅ votes

## 방법 2: 빠른 확인

### 테이블이 생성되었는지 확인
1. Supabase Dashboard > **Table Editor**
2. 다음 테이블들이 보여야 함:
   - `sessions`
   - `questions`
   - `votes`

### 테이블이 없다면?
→ 위의 방법 1을 따라 마이그레이션 실행

## 문제 해결

### "relation already exists" 오류
- 이미 테이블이 생성된 것 → 정상
- 다른 오류가 없다면 무시 가능

### "permission denied" 오류
- Supabase 프로젝트 소유자 권한 확인
- 다시 로그인 후 시도
