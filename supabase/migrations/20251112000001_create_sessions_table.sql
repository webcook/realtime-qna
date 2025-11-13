-- Sessions 테이블 생성
CREATE TABLE IF NOT EXISTS public.sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL DEFAULT '새 Q&A 세션',
    host_id UUID,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    is_active BOOLEAN NOT NULL DEFAULT true,
    participant_count INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT sessions_code_length CHECK (char_length(code) = 6)
);

-- 코드에 대한 인덱스 (빠른 세션 조회)
CREATE INDEX IF NOT EXISTS idx_sessions_code ON public.sessions(code);
CREATE INDEX IF NOT EXISTS idx_sessions_is_active ON public.sessions(is_active);
CREATE INDEX IF NOT EXISTS idx_sessions_created_at ON public.sessions(created_at DESC);

-- 코멘트 추가
COMMENT ON TABLE public.sessions IS '실시간 Q&A 세션 정보';
COMMENT ON COLUMN public.sessions.code IS '6자리 고유 세션 코드';
COMMENT ON COLUMN public.sessions.participant_count IS '현재 참가자 수 (실시간 업데이트)';


