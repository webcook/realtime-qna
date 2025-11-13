# realtime-qna 설정 가이드

## ⚠️ 중요: 다음 단계를 완료해야 합니다

### 1. Supabase Anon Key 설정

현재 `.env.local` 파일에 Supabase Anon Key가 설정되지 않았습니다.

**설정 방법:**

1. [Supabase Dashboard](https://supabase.com/dashboard) 접속
2. 프로젝트 선택
3. 좌측 메뉴에서 **Settings** > **API** 클릭
4. **Project API keys** 섹션에서 `anon` `public` 키 복사
5. `.env.local` 파일을 열고 다음과 같이 업데이트:

```env
VITE_SUPABASE_URL=https://bskrhnoioydfoyaqsmdp.supabase.co
VITE_SUPABASE_ANON_KEY=여기에-복사한-키-붙여넣기
```

### 2. 데이터베이스 마이그레이션 실행

데이터베이스 테이블을 생성해야 합니다.

**방법 1: Supabase Studio (추천)**

1. [Supabase Dashboard](https://supabase.com/dashboard) 접속
2. 프로젝트 선택
3. 좌측 메뉴에서 **SQL Editor** 클릭
4. **New query** 버튼 클릭
5. `supabase/migrations/00_all_migrations.sql` 파일 내용 복사
6. SQL Editor에 붙여넣고 **Run** 버튼 클릭 ▶️

**방법 2: 터미널**

```bash
# 파일 내용을 클립보드에 복사
cat supabase/migrations/00_all_migrations.sql | pbcopy

# Supabase Studio SQL Editor에 붙여넣기
```

### 3. 개발 서버 시작

환경 변수와 데이터베이스 설정이 완료되면:

```bash
npm run dev
```

브라우저에서 http://localhost:5173 접속

## ✅ 설정 확인

모든 설정이 완료되면:

1. **홈페이지**가 정상적으로 로드됨
2. **"세션 만들기"** 버튼 클릭 시 세션이 생성됨
3. **QR 코드**와 **세션 코드**가 표시됨
4. 생성된 세션으로 **참가자 페이지** 접속 가능

## 🔧 문제 해결

### "세션 생성 실패" 오류
- `.env.local` 파일의 Anon Key 확인
- 브라우저 개발자 도구 Console에서 에러 메시지 확인
- Supabase 프로젝트가 활성화되어 있는지 확인

### "테이블을 찾을 수 없음" 오류
- 데이터베이스 마이그레이션이 실행되었는지 확인
- Supabase Studio > Table Editor에서 테이블 확인
  - `sessions`
  - `questions`
  - `votes`

### 개발 서버가 시작되지 않음
```bash
# node_modules 삭제 후 재설치
rm -rf node_modules package-lock.json
npm install
npm run dev
```

## 📚 추가 자료

- [Supabase 문서](https://supabase.com/docs)
- [React Router 문서](https://reactrouter.com)
- [shadcn/ui 문서](https://ui.shadcn.com)
