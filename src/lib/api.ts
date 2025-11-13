import { supabase } from './supabase'
import type { Session, Question, CreateSessionInput, CreateQuestionInput, QuestionStatus } from '@/types/database'

// 세션 코드 생성 (6자리 랜덤 영숫자)
export function generateSessionCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789' // 혼동하기 쉬운 문자 제외 (I, O, 0, 1)
  let code = ''
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return code
}

// 세션 생성
export async function createSession(input: CreateSessionInput = {}): Promise<Session | null> {
  try {
    // 고유 코드 생성 (중복 체크)
    let code = generateSessionCode()
    let attempts = 0
    const maxAttempts = 10

    while (attempts < maxAttempts) {
      const { data: existingSession } = await supabase
        .from('sessions')
        .select('id')
        .eq('code', code)
        .single()

      if (!existingSession) break
      code = generateSessionCode()
      attempts++
    }

    if (attempts >= maxAttempts) {
      throw new Error('세션 코드 생성 실패')
    }

    const { data, error } = await supabase
      .from('sessions')
      .insert({
        code,
        title: input.title || '새 Q&A 세션',
        is_active: true,
      })
      .select()
      .single()

    if (error) throw error
    return data
  } catch (error) {
    console.error('세션 생성 오류:', error)
    return null
  }
}

// 세션 조회 (코드로)
export async function getSessionByCode(code: string): Promise<Session | null> {
  try {
    const { data, error } = await supabase
      .from('sessions')
      .select('*')
      .eq('code', code.toUpperCase())
      .single()

    if (error) throw error
    return data
  } catch (error) {
    console.error('세션 조회 오류:', error)
    return null
  }
}

// 세션 조회 (ID로)
export async function getSessionById(id: string): Promise<Session | null> {
  try {
    const { data, error } = await supabase
      .from('sessions')
      .select('*')
      .eq('id', id)
      .single()

    if (error) throw error
    return data
  } catch (error) {
    console.error('세션 조회 오류:', error)
    return null
  }
}

// 질문 목록 조회
export async function getQuestions(sessionId: string): Promise<Question[]> {
  try {
    const { data, error } = await supabase
      .from('questions')
      .select('*')
      .eq('session_id', sessionId)
      .neq('status', 'hidden')
      .order('upvotes', { ascending: false })
      .order('created_at', { ascending: false })

    if (error) throw error
    return data || []
  } catch (error) {
    console.error('질문 조회 오류:', error)
    return []
  }
}

// 질문 생성
export async function createQuestion(input: CreateQuestionInput): Promise<Question | null> {
  try {
    const { data, error } = await supabase
      .from('questions')
      .insert({
        session_id: input.session_id,
        content: input.content,
        author_name: input.author_name || null,
        status: 'pending',
      })
      .select()
      .single()

    if (error) throw error
    return data
  } catch (error) {
    console.error('질문 생성 오류:', error)
    return null
  }
}

// 질문 상태 업데이트
export async function updateQuestionStatus(
  questionId: string,
  status: QuestionStatus
): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('questions')
      .update({ status })
      .eq('id', questionId)

    if (error) throw error
    return true
  } catch (error) {
    console.error('질문 상태 업데이트 오류:', error)
    return false
  }
}

// 좋아요 추가
export async function addVote(questionId: string, fingerprint: string): Promise<boolean> {
  try {
    // 투표 추가
    const { error: voteError } = await supabase
      .from('votes')
      .insert({
        question_id: questionId,
        voter_fingerprint: fingerprint,
      })

    if (voteError) throw voteError

    // 좋아요 수 증가
    const { error: updateError } = await supabase.rpc('increment_upvotes', {
      question_id: questionId,
    })

    // RPC 함수가 없으면 직접 업데이트
    if (updateError) {
      const { data: question } = await supabase
        .from('questions')
        .select('upvotes')
        .eq('id', questionId)
        .single()

      if (question) {
        await supabase
          .from('questions')
          .update({ upvotes: question.upvotes + 1 })
          .eq('id', questionId)
      }
    }

    return true
  } catch (error) {
    console.error('좋아요 추가 오류:', error)
    return false
  }
}

// 브라우저 fingerprint 생성
export function getBrowserFingerprint(): string {
  const key = 'qna_fingerprint'
  let fingerprint = localStorage.getItem(key)

  if (!fingerprint) {
    fingerprint = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    localStorage.setItem(key, fingerprint)
  }

  return fingerprint
}


