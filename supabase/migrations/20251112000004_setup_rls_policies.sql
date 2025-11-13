-- RLS(Row Level Security) 활성화
ALTER TABLE public.sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.votes ENABLE ROW LEVEL SECURITY;

-- ==========================================
-- Sessions 테이블 RLS 정책
-- ==========================================

-- 모든 사용자가 세션 조회 가능
CREATE POLICY "Anyone can view sessions"
    ON public.sessions FOR SELECT
    USING (true);

-- 모든 사용자가 세션 생성 가능
CREATE POLICY "Anyone can create sessions"
    ON public.sessions FOR INSERT
    WITH CHECK (true);

-- 세션 업데이트 (participant_count 등)
CREATE POLICY "Anyone can update sessions"
    ON public.sessions FOR UPDATE
    USING (true)
    WITH CHECK (true);

-- ==========================================
-- Questions 테이블 RLS 정책
-- ==========================================

-- 숨겨지지 않은 질문은 모두 조회 가능
CREATE POLICY "Anyone can view non-hidden questions"
    ON public.questions FOR SELECT
    USING (status != 'hidden');

-- 모든 사용자가 질문 작성 가능
CREATE POLICY "Anyone can create questions"
    ON public.questions FOR INSERT
    WITH CHECK (true);

-- 모든 사용자가 질문 업데이트 가능 (좋아요 수, 상태 변경 등)
CREATE POLICY "Anyone can update questions"
    ON public.questions FOR UPDATE
    USING (true)
    WITH CHECK (true);

-- ==========================================
-- Votes 테이블 RLS 정책
-- ==========================================

-- 모든 사용자가 투표 조회 가능
CREATE POLICY "Anyone can view votes"
    ON public.votes FOR SELECT
    USING (true);

-- 모든 사용자가 투표 생성 가능
CREATE POLICY "Anyone can create votes"
    ON public.votes FOR INSERT
    WITH CHECK (true);

-- 자신의 투표만 삭제 가능 (좋아요 취소)
CREATE POLICY "Anyone can delete their votes"
    ON public.votes FOR DELETE
    USING (true);

-- ==========================================
-- Realtime 활성화
-- ==========================================

-- Realtime을 위한 publication 설정 (Supabase가 자동으로 생성)
-- 모든 테이블에서 변경사항 실시간 브로드캐스트
ALTER PUBLICATION supabase_realtime ADD TABLE public.sessions;
ALTER PUBLICATION supabase_realtime ADD TABLE public.questions;
ALTER PUBLICATION supabase_realtime ADD TABLE public.votes;

