-- ==========================================
-- realtime-qna 전체 데이터베이스 스키마
-- 모든 마이그레이션을 하나의 파일로 통합
-- ==========================================

-- ==========================================
-- 1. Sessions 테이블
-- ==========================================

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

CREATE INDEX IF NOT EXISTS idx_sessions_code ON public.sessions(code);
CREATE INDEX IF NOT EXISTS idx_sessions_is_active ON public.sessions(is_active);
CREATE INDEX IF NOT EXISTS idx_sessions_created_at ON public.sessions(created_at DESC);

COMMENT ON TABLE public.sessions IS '실시간 Q&A 세션 정보';
COMMENT ON COLUMN public.sessions.code IS '6자리 고유 세션 코드';

-- ==========================================
-- 2. Questions 테이블
-- ==========================================

DO $$ BEGIN
    CREATE TYPE question_status AS ENUM ('pending', 'answered', 'hidden', 'pinned');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

CREATE TABLE IF NOT EXISTS public.questions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID NOT NULL REFERENCES public.sessions(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    author_name TEXT,
    upvotes INTEGER NOT NULL DEFAULT 0,
    status question_status NOT NULL DEFAULT 'pending',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT questions_content_not_empty CHECK (char_length(trim(content)) > 0),
    CONSTRAINT questions_upvotes_non_negative CHECK (upvotes >= 0)
);

CREATE INDEX IF NOT EXISTS idx_questions_session_id ON public.questions(session_id);
CREATE INDEX IF NOT EXISTS idx_questions_status ON public.questions(status);
CREATE INDEX IF NOT EXISTS idx_questions_upvotes ON public.questions(upvotes DESC);
CREATE INDEX IF NOT EXISTS idx_questions_created_at ON public.questions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_questions_session_status ON public.questions(session_id, status);

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

DROP TRIGGER IF EXISTS update_questions_updated_at ON public.questions;
CREATE TRIGGER update_questions_updated_at
    BEFORE UPDATE ON public.questions
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

COMMENT ON TABLE public.questions IS '세션별 질문 목록';

-- ==========================================
-- 3. Votes 테이블
-- ==========================================

CREATE TABLE IF NOT EXISTS public.votes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
    voter_fingerprint TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT votes_unique_vote UNIQUE (question_id, voter_fingerprint)
);

CREATE INDEX IF NOT EXISTS idx_votes_question_id ON public.votes(question_id);
CREATE INDEX IF NOT EXISTS idx_votes_fingerprint ON public.votes(voter_fingerprint);

COMMENT ON TABLE public.votes IS '질문 투표 기록';

-- ==========================================
-- 4. RLS 정책
-- ==========================================

ALTER TABLE public.sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.votes ENABLE ROW LEVEL SECURITY;

-- Sessions 정책
DROP POLICY IF EXISTS "Anyone can view sessions" ON public.sessions;
CREATE POLICY "Anyone can view sessions"
    ON public.sessions FOR SELECT
    USING (true);

DROP POLICY IF EXISTS "Anyone can create sessions" ON public.sessions;
CREATE POLICY "Anyone can create sessions"
    ON public.sessions FOR INSERT
    WITH CHECK (true);

DROP POLICY IF EXISTS "Anyone can update sessions" ON public.sessions;
CREATE POLICY "Anyone can update sessions"
    ON public.sessions FOR UPDATE
    USING (true);

-- Questions 정책
DROP POLICY IF EXISTS "Anyone can view non-hidden questions" ON public.questions;
CREATE POLICY "Anyone can view non-hidden questions"
    ON public.questions FOR SELECT
    USING (status != 'hidden');

DROP POLICY IF EXISTS "Anyone can create questions" ON public.questions;
CREATE POLICY "Anyone can create questions"
    ON public.questions FOR INSERT
    WITH CHECK (true);

DROP POLICY IF EXISTS "Anyone can update questions" ON public.questions;
CREATE POLICY "Anyone can update questions"
    ON public.questions FOR UPDATE
    USING (true);

-- Votes 정책
DROP POLICY IF EXISTS "Anyone can view votes" ON public.votes;
CREATE POLICY "Anyone can view votes"
    ON public.votes FOR SELECT
    USING (true);

DROP POLICY IF EXISTS "Anyone can create votes" ON public.votes;
CREATE POLICY "Anyone can create votes"
    ON public.votes FOR INSERT
    WITH CHECK (true);

DROP POLICY IF EXISTS "Anyone can delete their votes" ON public.votes;
CREATE POLICY "Anyone can delete their votes"
    ON public.votes FOR DELETE
    USING (true);

-- ==========================================
-- 5. Realtime 활성화
-- ==========================================

ALTER PUBLICATION supabase_realtime ADD TABLE public.sessions;
ALTER PUBLICATION supabase_realtime ADD TABLE public.questions;
ALTER PUBLICATION supabase_realtime ADD TABLE public.votes;


