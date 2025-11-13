import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import type { Question, QuestionStatus } from '@/types/database'
import { ThumbsUp, MoreVertical, Pin, Eye, EyeOff, CheckCircle } from 'lucide-react'

interface QuestionItemProps {
  question: Question
  onUpvote?: (questionId: string) => void
  userHasVoted?: boolean
  showActions?: boolean
  onUpdateStatus?: (questionId: string, status: QuestionStatus) => void
  isHost?: boolean
}

export default function QuestionItem({
  question,
  onUpvote,
  userHasVoted = false,
  showActions = true,
  onUpdateStatus,
  isHost = false,
}: QuestionItemProps) {
  const getStatusBadge = () => {
    switch (question.status) {
      case 'answered':
        return <Badge variant="secondary">답변완료</Badge>
      case 'pinned':
        return <Badge className="bg-yellow-500">고정</Badge>
      case 'hidden':
        return <Badge variant="destructive">숨김</Badge>
      default:
        return null
    }
  }

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000)

    if (seconds < 60) return '방금 전'
    if (seconds < 3600) return `${Math.floor(seconds / 60)}분 전`
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}시간 전`
    return `${Math.floor(seconds / 86400)}일 전`
  }

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="pt-6">
        <div className="flex gap-4">
          {/* 좋아요 버튼 */}
          {showActions && (
            <div className="flex flex-col items-center gap-1">
              <Button
                variant={userHasVoted ? 'default' : 'outline'}
                size="sm"
                className="h-10 w-10 rounded-full p-0"
                onClick={() => onUpvote?.(question.id)}
                disabled={userHasVoted}
              >
                <ThumbsUp className="h-4 w-4" />
              </Button>
              <span className="text-sm font-semibold text-gray-700">
                {question.upvotes}
              </span>
            </div>
          )}

          {/* 질문 내용 */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-2">
              <p className="text-base text-gray-900 break-words flex-1">
                {question.content}
              </p>
              <div className="flex items-center gap-2">
                {getStatusBadge()}
                {isHost && onUpdateStatus && (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      {question.status !== 'pinned' && (
                        <DropdownMenuItem
                          onClick={() => onUpdateStatus(question.id, 'pinned')}
                        >
                          <Pin className="mr-2 h-4 w-4" />
                          고정
                        </DropdownMenuItem>
                      )}
                      {question.status !== 'answered' && (
                        <DropdownMenuItem
                          onClick={() => onUpdateStatus(question.id, 'answered')}
                        >
                          <CheckCircle className="mr-2 h-4 w-4" />
                          답변 완료
                        </DropdownMenuItem>
                      )}
                      {question.status !== 'hidden' && (
                        <DropdownMenuItem
                          onClick={() => onUpdateStatus(question.id, 'hidden')}
                        >
                          <EyeOff className="mr-2 h-4 w-4" />
                          숨김
                        </DropdownMenuItem>
                      )}
                      {question.status !== 'pending' && (
                        <DropdownMenuItem
                          onClick={() => onUpdateStatus(question.id, 'pending')}
                        >
                          <Eye className="mr-2 h-4 w-4" />
                          원래대로
                        </DropdownMenuItem>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-500">
              {question.author_name && (
                <>
                  <span className="font-medium">{question.author_name}</span>
                  <span>•</span>
                </>
              )}
              <span>{formatTimeAgo(question.created_at)}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

