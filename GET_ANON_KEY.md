# Supabase Anon Key 가져오기

## 1. Supabase Dashboard 접속
👉 https://supabase.com/dashboard

## 2. 프로젝트 선택
- 사용 중인 프로젝트 클릭

## 3. API 설정 페이지로 이동
- 좌측 메뉴에서 ⚙️ **Settings** 클릭
- **API** 메뉴 클릭

## 4. Anon Key 복사
- **Project API keys** 섹션 찾기
- `anon` `public` 키 옆의 복사 버튼 클릭

## 5. .env.local 파일 업데이트
```env
VITE_SUPABASE_URL=https://bskrhnoioydfoyaqsmdp.supabase.co
VITE_SUPABASE_ANON_KEY=여기에_복사한_키_붙여넣기
```

⚠️ **중요**: 
- `your-anon-key-here` 부분을 실제 키로 변경
- 키는 `eyJ...` 로 시작하는 긴 문자열입니다
- 키 앞뒤로 공백이 없도록 주의

## 6. 개발 서버 재시작
```bash
# Ctrl+C로 서버 중지 후
npm run dev
```
