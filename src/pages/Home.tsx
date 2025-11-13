import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { createSession } from '@/lib/api'

export default function Home() {
  const navigate = useNavigate()
  const [sessionCode, setSessionCode] = useState('')
  const [isCreating, setIsCreating] = useState(false)

  const handleCreateSession = async () => {
    setIsCreating(true)
    try {
      const session = await createSession()
      if (session) {
        navigate(`/host/${session.id}`)
      } else {
        alert('세션 생성에 실패했습니다. 다시 시도해주세요.')
      }
    } catch (error) {
      console.error('세션 생성 오류:', error)
      alert('세션 생성 중 오류가 발생했습니다.')
    } finally {
      setIsCreating(false)
    }
  }

  const handleJoinSession = (e: React.FormEvent) => {
    e.preventDefault()
    if (sessionCode.trim().length === 6) {
      navigate(`/session/${sessionCode.trim().toUpperCase()}`)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4">
      <div className="w-full max-w-4xl">
        {/* 헤더 */}
        <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            실시간 Q&A
          </h1>
          <p className="text-lg md:text-xl text-gray-600">
            행사와 수업을 위한 질문 플랫폼 ✨
          </p>
        </div>

        {/* 메인 카드들 */}
        <div className="grid md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
          {/* 세션 만들기 카드 */}
          <Card className="hover:shadow-xl transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="text-2xl">세션 만들기</CardTitle>
              <CardDescription>
                새로운 Q&A 세션을 시작하고 질문을 받아보세요
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                onClick={handleCreateSession}
                size="lg"
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                disabled={isCreating}
              >
                {isCreating ? '생성 중...' : '새 세션 만들기'}
              </Button>
            </CardContent>
          </Card>

          {/* 세션 참가하기 카드 */}
          <Card className="hover:shadow-xl transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="text-2xl">세션 참가하기</CardTitle>
              <CardDescription>
                6자리 코드를 입력하여 세션에 참가하세요
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleJoinSession} className="space-y-4">
                <Input
                  type="text"
                  placeholder="세션 코드 입력 (예: ABC123)"
                  value={sessionCode}
                  onChange={(e) => setSessionCode(e.target.value.toUpperCase())}
                  maxLength={6}
                  className="text-center text-lg font-mono tracking-wider"
                />
                <Button
                  type="submit"
                  size="lg"
                  variant="outline"
                  className="w-full"
                  disabled={sessionCode.length !== 6}
                >
                  참가하기
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* 기능 소개 */}
        <div className="mt-16 grid md:grid-cols-3 gap-6 text-center animate-in fade-in slide-in-from-bottom-12 duration-700">
          <div className="p-6">
            <div className="text-4xl mb-3">🎯</div>
            <h3 className="font-semibold text-lg mb-2">실시간 질문</h3>
            <p className="text-gray-600 text-sm">
              참가자들이 자유롭게 질문을 작성하고 공유할 수 있습니다
            </p>
          </div>
          <div className="p-6">
            <div className="text-4xl mb-3">👍</div>
            <h3 className="font-semibold text-lg mb-2">좋아요 투표</h3>
            <p className="text-gray-600 text-sm">
              중요한 질문에 투표하여 우선순위를 정할 수 있습니다
            </p>
          </div>
          <div className="p-6">
            <div className="text-4xl mb-3">⚡</div>
            <h3 className="font-semibold text-lg mb-2">즉시 반영</h3>
            <p className="text-gray-600 text-sm">
              모든 변경사항이 실시간으로 동기화됩니다
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
