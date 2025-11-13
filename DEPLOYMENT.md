# Vercel 배포 가이드

이 문서는 realtime-qna 프로젝트를 Vercel에 배포하는 방법을 안내합니다.

## 📋 사전 준비

### 1. Vercel 계정 준비
- [Vercel](https://vercel.com) 계정이 필요합니다
- GitHub/GitLab/Bitbucket 계정으로 간편하게 가입 가능

### 2. Supabase 설정 완료 확인
다음 사항이 완료되었는지 확인하세요:
- ✅ Supabase 프로젝트 생성
- ✅ 데이터베이스 테이블 생성 (sessions, questions, votes)
- ✅ RLS 정책 적용
- ✅ Realtime 활성화

## 🚀 배포 방법

### 방법 1: Vercel CLI (권장)

#### 1단계: Vercel CLI 설치
```bash
npm i -g vercel
```

#### 2단계: 로그인
```bash
vercel login
```

#### 3단계: 프로젝트 배포
```bash
# 프로젝트 루트에서 실행
vercel
```

첫 배포 시 질문에 답변:
- **Set up and deploy?** → Y
- **Which scope?** → 본인 계정 선택
- **Link to existing project?** → N
- **Project name?** → realtime-qna (또는 원하는 이름)
- **Directory?** → ./
- **Override settings?** → N

#### 4단계: 환경 변수 설정
```bash
# Supabase URL 설정
vercel env add VITE_SUPABASE_URL

# Supabase Anon Key 설정
vercel env add VITE_SUPABASE_ANON_KEY
```

각 명령 실행 시:
1. 값을 입력/붙여넣기
2. 환경 선택: **Production, Preview, Development 모두 선택**

#### 5단계: 프로덕션 배포
```bash
vercel --prod
```

---

### 방법 2: GitHub 연동 (자동 배포)

#### 1단계: GitHub에 Push
```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

#### 2단계: Vercel에서 프로젝트 Import
1. [Vercel Dashboard](https://vercel.com/dashboard) 접속
2. **New Project** 클릭
3. GitHub 저장소 선택
4. **Import** 클릭

#### 3단계: 프로젝트 설정
- **Framework Preset**: Vite (자동 감지됨)
- **Root Directory**: ./
- **Build Command**: `npm run build` (자동 설정됨)
- **Output Directory**: `dist` (자동 설정됨)

#### 4단계: 환경 변수 추가
**Environment Variables** 섹션에서:

| Name | Value |
|------|-------|
| `VITE_SUPABASE_URL` | `https://your-project-id.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | `your-anon-key-here` |

> 💡 **환경 변수 값은 Supabase Dashboard에서 확인:**
> - URL: Settings → API → Project URL
> - Anon Key: Settings → API → Project API keys → anon public

#### 5단계: Deploy 클릭
- 자동으로 빌드 및 배포가 시작됩니다
- 완료되면 배포 URL이 제공됩니다 (예: `https://realtime-qna.vercel.app`)

---

## 🔄 자동 배포 설정 (GitHub 연동 시)

GitHub와 연동한 경우, 다음과 같이 자동으로 배포됩니다:

- **main 브랜치 push** → 프로덕션 배포
- **다른 브랜치 push** → 프리뷰 배포
- **Pull Request 생성** → 프리뷰 배포 + 댓글에 URL 추가

---

## ✅ 배포 확인

### 1. 웹사이트 접속
배포 완료 후 제공된 URL로 접속:
```
https://your-project.vercel.app
```

### 2. 기능 테스트
- ✅ 세션 생성 가능
- ✅ QR 코드 생성 확인
- ✅ 세션 참가 가능
- ✅ 질문 작성 및 투표 기능
- ✅ 실시간 업데이트 동작

### 3. 개발자 도구 확인
브라우저 콘솔(F12)에서 에러 확인:
- Supabase 연결 에러가 없어야 함
- 네트워크 요청이 정상적으로 처리되어야 함

---

## 🐛 문제 해결

### 빌드 실패
```bash
# 로컬에서 빌드 테스트
npm run build

# 성공하면 dist/ 폴더가 생성됨
```

### Supabase 연결 에러
1. Vercel Dashboard → 프로젝트 → Settings → Environment Variables
2. 환경 변수가 올바르게 설정되었는지 확인
3. 값 앞뒤에 공백이 없는지 확인
4. 환경 변수 수정 후 **재배포 필요**:
   ```bash
   vercel --prod
   ```
   또는 Vercel Dashboard → Deployments → 최신 배포 → Redeploy

### 라우팅 에러 (404)
- `vercel.json` 파일이 프로젝트 루트에 있는지 확인
- 파일 내용이 올바른지 확인

### Realtime 동작 안 함
1. Supabase Dashboard → Database → Replication 확인
2. `supabase_realtime` publication에 테이블 추가되었는지 확인:
   ```sql
   -- Supabase SQL Editor에서 실행
   SELECT * FROM pg_publication_tables
   WHERE pubname = 'supabase_realtime';
   ```
3. sessions, questions, votes 테이블이 모두 나타나야 함

---

## 📊 성능 최적화 (선택사항)

### 1. Code Splitting
현재 번들 크기가 큽니다 (561KB). 필요시 동적 import 적용:

```typescript
// Before
import { HostDashboard } from './pages/HostDashboard'

// After
const HostDashboard = lazy(() => import('./pages/HostDashboard'))
```

### 2. 이미지 최적화
public 폴더의 이미지를 WebP 형식으로 변환

### 3. CDN 캐싱
`vercel.json`에 이미 설정되어 있음 (assets 폴더 캐싱)

---

## 🔐 보안 체크리스트

- ✅ `.env` 파일이 `.gitignore`에 포함되어 있음
- ✅ Supabase RLS 정책이 적용되어 있음
- ✅ Anon Key만 사용 (Service Key는 사용 안 함)
- ✅ CORS 설정 확인 (Supabase는 기본적으로 모든 도메인 허용)

---

## 📱 커스텀 도메인 설정 (선택)

1. Vercel Dashboard → 프로젝트 → Settings → Domains
2. **Add** 클릭
3. 도메인 입력 (예: `qna.yourcompany.com`)
4. DNS 설정 안내에 따라 도메인 제공업체에서 설정
5. 자동으로 SSL 인증서 발급

---

## 🎉 완료!

배포가 완료되었습니다! 🚀

**프로덕션 URL**: `https://your-project.vercel.app`

질문이나 문제가 있다면:
- [Vercel 문서](https://vercel.com/docs)
- [Supabase 문서](https://supabase.com/docs)
- [GitHub Issues](https://github.com/your-username/realtime-qna/issues)

