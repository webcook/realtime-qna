-- Votes 테이블 생성 (중복 투표 방지)
CREATE TABLE IF NOT EXISTS public.votes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
    voter_fingerprint TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT votes_unique_vote UNIQUE (question_id, voter_fingerprint)
);

-- 인덱스 생성
CREATE INDEX IF NOT EXISTS idx_votes_question_id ON public.votes(question_id);
CREATE INDEX IF NOT EXISTS idx_votes_fingerprint ON public.votes(voter_fingerprint);

-- 코멘트 추가
COMMENT ON TABLE public.votes IS '질문 투표 기록 (중복 투표 방지)';
COMMENT ON COLUMN public.votes.voter_fingerprint IS '투표자 식별자 (브라우저 fingerprint)';


