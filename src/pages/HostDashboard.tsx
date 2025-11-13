import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import QuestionItem from '@/components/QuestionItem'
import QRCode from '@/components/QRCode'
import { getSessionById, updateQuestionStatus } from '@/lib/api'
import { useRealtimeQuestions } from '@/hooks/useRealtimeQuestions'
import type { Session as SessionType, QuestionStatus } from '@/types/database'
import { Users, MessageSquare, CheckCircle2 } from 'lucide-react'

export default function HostDashboard() {
  const { sessionId } = useParams<{ sessionId: string }>()
  const [session, setSession] = useState<SessionType | null>(null)
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | QuestionStatus>('all')

  const { questions } = useRealtimeQuestions(sessionId || null)

  useEffect(() => {
    if (!sessionId) return
    loadSession()
  }, [sessionId])

  const loadSession = async () => {
    if (!sessionId) return

    setLoading(true)
    try {
      const sessionData = await getSessionById(sessionId)
      if (!sessionData) {
        alert('세션을 찾을 수 없습니다.')
        return
      }
      setSession(sessionData)
    } catch (error) {
      console.error('세션 데이터 로드 오류:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateStatus = async (questionId: string, status: QuestionStatus) => {
    const success = await updateQuestionStatus(questionId, status)
    if (!success) {
      alert('상태 업데이트에 실패했습니다. 다시 시도해주세요.')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-6xl mx-auto">
          <Skeleton className="h-12 w-64 mb-8" />
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Skeleton className="h-24" />
            <Skeleton className="h-24" />
            <Skeleton className="h-24" />
          </div>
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
            <p className="text-sm text-gray-600">URL을 확인해주세요</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  const sessionUrl = `${window.location.origin}/session/${session.code}`

  const filteredQuestions = filter === 'all'
    ? questions
    : questions.filter((q) => q.status === filter)

  const stats = {
    total: questions.length,
    pending: questions.filter((q) => q.status === 'pending').length,
    answered: questions.filter((q) => q.status === 'answered').length,
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 헤더 */}
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto p-4">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">{session.title}</h1>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span>세션 코드: <span className="font-mono font-semibold">{session.code}</span></span>
            <Badge variant="secondary">발표자 모드</Badge>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4">
        <div className="grid lg:grid-cols-[1fr,320px] gap-6">
          {/* 메인 영역 - 질문 목록 */}
          <div>
            {/* 통계 카드 */}
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-blue-100 rounded-lg">
                      <MessageSquare className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold">{stats.total}</p>
                      <p className="text-sm text-gray-600">전체 질문</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-orange-100 rounded-lg">
                      <Users className="h-6 w-6 text-orange-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold">{stats.pending}</p>
                      <p className="text-sm text-gray-600">답변 대기</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-green-100 rounded-lg">
                      <CheckCircle2 className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold">{stats.answered}</p>
                      <p className="text-sm text-gray-600">답변 완료</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* 필터 버튼 */}
            <Card className="mb-4">
              <CardContent className="pt-6">
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant={filter === 'all' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilter('all')}
                  >
                    전체 ({questions.length})
                  </Button>
                  <Button
                    variant={filter === 'pending' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilter('pending')}
                  >
                    답변 대기 ({stats.pending})
                  </Button>
                  <Button
                    variant={filter === 'answered' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilter('answered')}
                  >
                    답변 완료 ({stats.answered})
                  </Button>
                  <Button
                    variant={filter === 'pinned' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilter('pinned')}
                  >
                    고정
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* 질문 목록 */}
            {filteredQuestions.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <p className="text-gray-600 mb-2">질문이 없습니다</p>
                  <p className="text-sm text-gray-500">
                    {filter === 'all'
                      ? '참가자들의 질문을 기다리는 중입니다'
                      : '해당 상태의 질문이 없습니다'}
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {filteredQuestions.map((question) => (
                  <QuestionItem
                    key={question.id}
                    question={question}
                    showActions={false}
                    isHost={true}
                    onUpdateStatus={handleUpdateStatus}
                  />
                ))}
              </div>
            )}
          </div>

          {/* 사이드바 - QR 코드 */}
          <div className="lg:sticky lg:top-4 h-fit">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">참가자 초대</CardTitle>
              </CardHeader>
              <CardContent>
                <QRCode url={sessionUrl} sessionCode={session.code} />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

