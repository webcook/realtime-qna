-- 질문 상태 열거형 타입 생성
DO $$ BEGIN
    CREATE TYPE question_status AS ENUM ('pending', 'answered', 'hidden', 'pinned');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Questions 테이블 생성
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

-- 인덱스 생성 (성능 최적화)
CREATE INDEX IF NOT EXISTS idx_questions_session_id ON public.questions(session_id);
CREATE INDEX IF NOT EXISTS idx_questions_status ON public.questions(status);
CREATE INDEX IF NOT EXISTS idx_questions_upvotes ON public.questions(upvotes DESC);
CREATE INDEX IF NOT EXISTS idx_questions_created_at ON public.questions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_questions_session_status ON public.questions(session_id, status);

-- updated_at 자동 업데이트 함수
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- updated_at 트리거
DROP TRIGGER IF EXISTS update_questions_updated_at ON public.questions;
CREATE TRIGGER update_questions_updated_at
    BEFORE UPDATE ON public.questions
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- 코멘트 추가
COMMENT ON TABLE public.questions IS '세션별 질문 목록';
COMMENT ON COLUMN public.questions.status IS '질문 상태: pending(대기), answered(답변완료), hidden(숨김), pinned(고정)';
COMMENT ON COLUMN public.questions.upvotes IS '좋아요 수';


