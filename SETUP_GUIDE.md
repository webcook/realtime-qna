# 🚀 Realtime Q&A 빠른 설정 가이드

## ✅ 현재 상태
- ✅ `.env` 파일 설정 완료
- ✅ 환경 변수 확인 완료
- ⚠️  데이터베이스 테이블 생성 필요

---

## 📋 단계별 설정

### 1️⃣ 데이터베이스 테이블 생성 (필수)

**SQL이 이미 클립보드에 복사되어 있습니다!**

#### 방법 A: 직접 링크로 접속 (가장 빠름)
👉 **https://supabase.com/dashboard/project/uvdlgmzhwopuxdluwfmg/sql/new**

1. 위 링크 클릭
2. `Cmd+V` 붙여넣기
3. **Run** 버튼 클릭 ▶️

#### 방법 B: Dashboard에서 수동 접속
1. https://supabase.com/dashboard
2. 프로젝트 선택
3. **SQL Editor** 클릭
4. **New query** 클릭
5. `Cmd+V` 붙여넣기
6. **Run** 버튼 클릭 ▶️

---

### 2️⃣ 테이블 생성 확인

SQL 실행 후, 터미널에서:

```bash
node test-supabase.js
```

**성공 시 출력:**
```
✅ sessions 테이블: 연결 성공
✅ questions 테이블: 연결 성공
✅ votes 테이블: 연결 성공
🎉 Supabase 설정이 완료되었습니다!
```

---

### 3️⃣ 개발 서버 시작

```bash
npm run dev
```

브라우저에서 **http://localhost:5173** 열기

---

## 🧪 동작 테스트

1. **"세션 만들기"** 버튼 클릭
2. ✅ QR 코드와 6자리 세션 코드가 표시되면 성공!

---

## 🆘 문제 해결

### ❌ "Could not find the table" 에러
→ 1️⃣ 단계의 SQL을 실행하지 않았습니다. 다시 실행하세요.

### ❌ "Invalid API key" 에러
→ `.env` 파일의 `VITE_SUPABASE_ANON_KEY`를 확인하세요.
   - Supabase Dashboard > Settings > API > anon public

### ❌ "Connection refused" 에러
→ `.env` 파일의 `VITE_SUPABASE_URL`을 확인하세요.
   - 형식: `https://[프로젝트ID].supabase.co`

---

## 📁 생성된 테이블

SQL 실행 후 생성되는 테이블:

- **`sessions`** - Q&A 세션 정보
- **`questions`** - 질문 목록
- **`votes`** - 좋아요 투표 기록

각 테이블에는 RLS(Row Level Security) 정책이 자동으로 적용됩니다.

---

## 🔍 추가 확인

### Table Editor에서 확인
1. Supabase Dashboard > **Table Editor** 클릭
2. 다음 테이블들이 보여야 합니다:
   - ✅ sessions
   - ✅ questions
   - ✅ votes

### Database Functions 확인
- `increment_upvotes()` - 질문 좋아요 카운트 증가
- `update_updated_at_column()` - 업데이트 시간 자동 갱신

---

## 📞 지원

문제가 계속되면:
1. 브라우저 콘솔(F12) 열기
2. 빨간색 에러 메시지 복사
3. 에러 내용 공유

---

## ✨ 완료 체크리스트

- [ ] SQL 실행 완료
- [ ] `node test-supabase.js` 성공
- [ ] 개발 서버 실행 (`npm run dev`)
- [ ] 세션 생성 테스트 성공
- [ ] QR 코드 표시 확인

모든 항목에 체크되면 설정 완료! 🎉


