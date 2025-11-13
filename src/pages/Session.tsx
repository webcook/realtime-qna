import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import QuestionItem from '@/components/QuestionItem'
import QuestionForm from '@/components/QuestionForm'
import { getSessionByCode, addVote, getBrowserFingerprint } from '@/lib/api'
import { useRealtimeQuestions } from '@/hooks/useRealtimeQuestions'
import type { Session as SessionType } from '@/types/database'
import { Plus } from 'lucide-react'

export default function Session() {
  const { code } = useParams<{ code: string }>()
  const [session, setSession] = useState<SessionType | null>(null)
  const [sessionLoading, setSessionLoading] = useState(true)
  const [votedQuestions, setVotedQuestions] = useState<Set<string>>(new Set())
  const [isQuestionFormOpen, setIsQuestionFormOpen] = useState(false)
  const fingerprint = getBrowserFingerprint()

  // Realtime 구독을 통한 질문 목록 관리
  const { questions, loading: questionsLoading, setQuestions } = useRealtimeQuestions(session?.id || null)

  useEffect(() => {
    if (!code) return
    loadSession()
  }, [code])

  const loadSession = async () => {
    if (!code) return

    setSessionLoading(true)
    try {
      const sessionData = await getSessionByCode(code)
      if (!sessionData) {
        alert('세션을 찾을 수 없습니다.')
        return
      }

      setSession(sessionData)

      // 로컬 스토리지에서 투표 기록 불러오기
      const voted = localStorage.getItem(`voted_${sessionData.id}`)
      if (voted) {
        setVotedQuestions(new Set(JSON.parse(voted)))
      }
    } catch (error) {
      console.error('세션 데이터 로드 오류:', error)
    } finally {
      setSessionLoading(false)
    }
  }

  const handleUpvote = async (questionId: string) => {
    if (!session || votedQuestions.has(questionId)) return

    const success = await addVote(questionId, fingerprint)
    if (success) {
      // 낙관적 UI 업데이트
      setQuestions((prev) =>
        prev.map((q) =>
          q.id === questionId ? { ...q, upvotes: q.upvotes + 1 } : q
        ).sort((a, b) => b.upvotes - a.upvotes)
      )

      // 투표 기록 저장
      const newVoted = new Set(votedQuestions).add(questionId)
      setVotedQuestions(newVoted)
      localStorage.setItem(`voted_${session.id}`, JSON.stringify([...newVoted]))
    }
  }

  const loading = sessionLoading || questionsLoading

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-4xl mx-auto">
          <Skeleton className="h-12 w-48 mb-4" />
          <Skeleton className="h-24 w-full mb-4" />
          <Skeleton className="h-24 w-full mb-4" />
        </div>
      </div>
    )
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6 text-center">
            <p className="text-lg text-gray-900 mb-2">세션을 찾을 수 없습니다</p>
            <p className="text-sm text-gray-600">코드를 확인해주세요</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* 헤더 */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-4xl mx-auto p-4">
          <h1 className="text-2xl font-bold text-gray-900">{session.title}</h1>
          <p className="text-sm text-gray-600">세션 코드: {session.code}</p>
        </div>
      </div>

      {/* 질문 목록 */}
      <div className="max-w-4xl mx-auto p-4">
        {questions.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-gray-600 mb-4">아직 질문이 없습니다</p>
              <p className="text-sm text-gray-500">
                첫 질문을 작성해보세요!
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {questions.map((question) => (
              <QuestionItem
                key={question.id}
                question={question}
                onUpvote={handleUpvote}
                userHasVoted={votedQuestions.has(question.id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* 플로팅 질문 작성 버튼 */}
      <div className="fixed bottom-6 right-6">
        <Button
          size="lg"
          className="rounded-full h-14 w-14 shadow-lg"
          onClick={() => setIsQuestionFormOpen(true)}
        >
          <Plus className="h-6 w-6" />
        </Button>
      </div>

      {/* 질문 작성 다이얼로그 */}
      {session && (
        <QuestionForm
          open={isQuestionFormOpen}
          onOpenChange={setIsQuestionFormOpen}
          sessionId={session.id}
          onQuestionCreated={() => setIsQuestionFormOpen(false)}
        />
      )}
    </div>
  )
}

