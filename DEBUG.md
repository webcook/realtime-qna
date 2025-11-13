# 디버깅 가이드

## 브라우저 개발자 도구에서 에러 확인

### 1. 개발자 도구 열기
- **Chrome/Edge**: `F12` 또는 `Cmd+Option+I` (Mac)
- **Firefox**: `F12` 또는 `Cmd+Option+I` (Mac)
- **Safari**: `Cmd+Option+C` (Mac, 개발자 메뉴 활성화 필요)

### 2. Console 탭 확인
- 빨간색 에러 메시지 확인
- 주요 에러 유형:

#### 에러 1: "Invalid API key"
```
Error: Invalid API key
```
**해결**: `.env.local`의 `VITE_SUPABASE_ANON_KEY` 확인

#### 에러 2: "relation does not exist"
```
relation "public.sessions" does not exist
```
**해결**: 데이터베이스 마이그레이션 실행

#### 에러 3: "Failed to fetch"
```
Failed to fetch
```
**해결**: 
- Supabase 프로젝트가 활성화되어 있는지 확인
- 인터넷 연결 확인

### 3. Network 탭 확인
- **Network** 탭 클릭
- 빨간색으로 표시된 요청 확인
- 해당 요청 클릭 → **Preview** 또는 **Response** 탭에서 에러 메시지 확인

## 일반적인 문제 해결

### 환경 변수가 적용되지 않음
```bash
# 개발 서버 완전히 중지 (Ctrl+C)
# 그 다음 다시 시작
npm run dev
```

⚠️ **중요**: `.env.local` 파일 수정 후 **반드시 서버 재시작** 필요!

### 캐시 문제
- 브라우저에서 `Cmd+Shift+R` (Mac) 또는 `Ctrl+Shift+R` (Windows)
- 강력 새로고침으로 캐시 무시

### 여전히 안 될 때
```bash
# 1. 의존성 재설치
rm -rf node_modules package-lock.json
npm install

# 2. 빌드 폴더 삭제
rm -rf dist

# 3. 개발 서버 재시작
npm run dev
```
