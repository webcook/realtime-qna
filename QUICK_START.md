# 🚀 빠른 시작 가이드

## 1단계: Supabase 정보 확인

### Supabase Dashboard 열기
👉 **https://supabase.com/dashboard**

### 정보 가져오기
1. 프로젝트 선택
2. 좌측 메뉴: **⚙️ Settings** > **API**
3. 다음 정보 복사:
   - **Project URL**: `https://xxx.supabase.co`
   - **anon public key**: `eyJ...` (긴 문자열)

---

## 2단계: .env.local 파일 업데이트

프로젝트 루트의 `.env.local` 파일을 열고 아래 값을 변경:

```env
VITE_SUPABASE_URL=https://당신의프로젝트.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ여기에실제키붙여넣기
```

**⚠️ 중요**:
- `your-anon-key-here`를 실제 키로 변경
- 키 앞뒤 공백 없이 붙여넣기
- 저장 후 파일 닫기

---

## 3단계: 데이터베이스 마이그레이션

### SQL 복사
터미널에서:
```bash
cd /Users/webcook/_Study/Vibe-cursor/11.12/realtime-qna
cat supabase/migrations/00_all_migrations.sql | pbcopy
```

### SQL 실행
1. **Supabase Dashboard** > **SQL Editor**
2. **New query** 클릭
3. `Cmd+V` 붙여넣기
4. **Run** 버튼 (▶️) 클릭
5. 완료 대기 (5-10초)

### 테이블 확인
**Table Editor**에서 다음 테이블이 보여야 함:
- ✅ `sessions`
- ✅ `questions`
- ✅ `votes`

---

## 4단계: 개발 서버 시작

```bash
# 서버 재시작 (기존 서버가 실행 중이라면 Ctrl+C로 중지 후)
npm run dev
```

브라우저에서 열기: **http://localhost:5173**

---

## 5단계: 테스트

1. **"세션 만들기"** 버튼 클릭
2. ✅ QR 코드와 세션 코드가 표시되면 **성공!**
3. ✅ 세션 코드를 복사해서 "세션 참가하기"에 입력
4. ✅ 질문 작성 및 좋아요 테스트

---

## 🆘 문제 해결

### "세션 생성 실패" 에러
1. `.env.local` 파일의 키 값 확인
2. 브라우저 Console (F12) 에러 확인
3. 개발 서버 재시작

### "relation does not exist" 에러
- 3단계 마이그레이션이 실행되지 않음
- SQL Editor에서 다시 실행

### 환경 변수가 적용 안 됨
- `.env.local` 수정 후 **반드시 서버 재시작**
- `Ctrl+C` → `npm run dev`

### 캐시 문제
- 브라우저 강력 새로고침: `Cmd+Shift+R`

---

## 📞 추가 도움이 필요하면?

브라우저 Console (F12) 의 에러 메시지를 확인하고 알려주세요!


