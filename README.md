# 실시간 Q&A 플랫폼 🎯

Slido 스타일의 실시간 질문 및 투표 웹 서비스

## ✨ 주요 기능

- 🎪 **세션 생성 및 참가**: 6자리 코드 또는 QR 코드로 간편한 입장
- ❓ **실시간 질문**: 익명 또는 이름으로 질문 작성
- 👍 **좋아요 투표**: 중요한 질문에 투표하여 우선순위 결정
- ⚡ **실시간 동기화**: 모든 변경사항이 즉시 반영 (Supabase Realtime)
- 🎛️ **발표자 관리**: 질문 숨김, 고정, 답변완료 처리
- 📊 **통계 대시보드**: 질문 수, 답변 완료율 실시간 표시
- 📱 **반응형 디자인**: 모바일/태블릿/데스크톱 완벽 지원

## 🛠️ 기술 스택

- **Frontend**: React 19 + Vite + TypeScript
- **UI Library**: shadcn/ui + Tailwind CSS
- **Backend**: Supabase (PostgreSQL + Realtime)
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **QR Code**: qrcode.react

## 📋 사전 요구사항

- Node.js 18 이상
- Supabase 계정

## 🚀 설치 및 실행

### 1. 의존성 설치

\`\`\`bash
npm install
\`\`\`

### 2. 환경 변수 설정

\`.env.local\` 파일을 생성하고 다음 내용을 입력하세요:

\`\`\`env
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_ANON_KEY=your-anon-key
\`\`\`

Supabase 프로젝트 설정에서 URL과 Anon Key를 확인할 수 있습니다:
1. [Supabase Dashboard](https://supabase.com/dashboard) 접속
2. 프로젝트 선택
3. **Settings > API** 메뉴
4. Project URL과 anon public key 복사

### 3. 데이터베이스 설정

Supabase SQL Editor에서 다음 마이그레이션 파일을 실행하세요:

\`\`\`bash
supabase/migrations/00_all_migrations.sql
\`\`\`

또는 Supabase Studio SQL Editor에서:
1. SQL Editor 열기
2. \`00_all_migrations.sql\` 파일 내용 복사
3. Run 버튼 클릭

### 4. 개발 서버 실행

\`\`\`bash
npm run dev
\`\`\`

브라우저에서 [http://localhost:5173](http://localhost:5173)으로 접속

### 5. 프로덕션 빌드

\`\`\`bash
npm run build
npm run preview
\`\`\`

## 🌐 Vercel 배포

### 빠른 배포 (CLI)

\`\`\`bash
# 1. Vercel CLI 설치
npm i -g vercel

# 2. 로그인
vercel login

# 3. 배포
vercel

# 4. 환경 변수 설정
vercel env add VITE_SUPABASE_URL
vercel env add VITE_SUPABASE_ANON_KEY

# 5. 프로덕션 배포
vercel --prod
\`\`\`

### GitHub 자동 배포

1. GitHub 저장소에 Push
2. [Vercel Dashboard](https://vercel.com/new)에서 Import
3. 환경 변수 설정 후 Deploy

**상세 가이드**: [DEPLOYMENT.md](./DEPLOYMENT.md) 참고

## 📁 프로젝트 구조

\`\`\`
realtime-qna/
├── src/
│   ├── components/          # React 컴포넌트
│   │   ├── ui/             # shadcn/ui 컴포넌트
│   │   ├── QuestionItem.tsx
│   │   ├── QuestionForm.tsx
│   │   └── QRCode.tsx
│   ├── pages/              # 페이지 컴포넌트
│   │   ├── Home.tsx        # 랜딩 페이지
│   │   ├── Session.tsx     # 참가자 페이지
│   │   ├── HostDashboard.tsx # 발표자 대시보드
│   │   └── NotFound.tsx
│   ├── hooks/              # Custom Hooks
│   │   └── useRealtimeQuestions.ts
│   ├── lib/                # 유틸리티 함수
│   │   ├── api.ts          # API 함수
│   │   ├── supabase.ts     # Supabase 클라이언트
│   │   └── utils.ts
│   ├── types/              # TypeScript 타입
│   │   └── database.ts
│   └── App.tsx             # 메인 앱 컴포넌트
├── supabase/
│   └── migrations/         # 데이터베이스 마이그레이션
└── public/                 # 정적 파일
\`\`\`

## 🎮 사용 방법

### 발표자 (Host)

1. 홈페이지에서 "**세션 만들기**" 클릭
2. 생성된 **QR 코드** 또는 **세션 코드**를 참가자에게 공유
3. 발표자 대시보드에서 질문 관리:
   - 📌 **고정**: 중요한 질문 상단 고정
   - ✅ **답변 완료**: 답변한 질문 표시
   - 🙈 **숨김**: 부적절한 질문 숨김
   - 👁️ **원래대로**: 상태 초기화

### 참가자 (Participant)

1. QR 코드 스캔 또는 6자리 세션 코드 입력
2. 세션 입장 후 질문 목록 확인
3. **+ 버튼**으로 새 질문 작성
4. 다른 참가자의 질문에 **👍 좋아요** 투표
5. 실시간으로 업데이트되는 질문 확인

## 📊 데이터베이스 스키마

### Sessions 테이블
- 세션 정보 저장
- 고유한 6자리 코드로 식별

### Questions 테이블
- 세션별 질문 저장
- 상태: pending, answered, hidden, pinned
- 좋아요 수 추적

### Votes 테이블
- 투표 기록 저장
- 중복 투표 방지

## 🔒 보안

- **RLS (Row Level Security)** 활성화
- 읽기: 모든 사용자 가능 (숨김 질문 제외)
- 쓰기: 제한적 허용 (익명 사용자 포함)

## 🚧 향후 개선 사항

- [ ] 사용자 인증 및 계정 관리
- [ ] 세션 기록 및 분석
- [ ] 질문 검색 기능
- [ ] 다국어 지원
- [ ] 이미지/파일 첨부
- [ ] 투표/폴링 기능

## 📝 라이선스

MIT

## 👨‍💻 개발자

이 프로젝트는 TaskMaster AI MCP를 활용하여 체계적으로 개발되었습니다.
