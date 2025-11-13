// Database 타입 정의

export type QuestionStatus = 'pending' | 'answered' | 'hidden' | 'pinned'

export interface Session {
  id: string
  code: string
  title: string
  host_id: string | null
  created_at: string
  is_active: boolean
  participant_count: number
}

export interface Question {
  id: string
  session_id: string
  content: string
  author_name: string | null
  upvotes: number
  status: QuestionStatus
  created_at: string
  updated_at: string
}

export interface Vote {
  id: string
  question_id: string
  voter_fingerprint: string
  created_at: string
}

// API 응답 타입
export interface SessionWithQuestions extends Session {
  questions?: Question[]
}

export interface QuestionWithVotes extends Question {
  votes?: Vote[]
  user_has_voted?: boolean
}

// 폼 입력 타입
export interface CreateSessionInput {
  title?: string
}

export interface CreateQuestionInput {
  session_id: string
  content: string
  author_name?: string
}

export interface CreateVoteInput {
  question_id: string
  voter_fingerprint: string
}

export interface UpdateQuestionStatusInput {
  id: string
  status: QuestionStatus
}


