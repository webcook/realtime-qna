import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { createQuestion } from '@/lib/api'

interface QuestionFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  sessionId: string
  onQuestionCreated?: () => void
}

export default function QuestionForm({
  open,
  onOpenChange,
  sessionId,
  onQuestionCreated,
}: QuestionFormProps) {
  const [content, setContent] = useState('')
  const [authorName, setAuthorName] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!content.trim()) return

    setIsSubmitting(true)
    try {
      const question = await createQuestion({
        session_id: sessionId,
        content: content.trim(),
        author_name: authorName.trim() || undefined,
      })

      if (question) {
        setContent('')
        setAuthorName('')
        onOpenChange(false)
        onQuestionCreated?.()
      } else {
        alert('질문 작성에 실패했습니다. 다시 시도해주세요.')
      }
    } catch (error) {
      console.error('질문 작성 오류:', error)
      alert('질문 작성 중 오류가 발생했습니다.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>질문 작성하기</DialogTitle>
          <DialogDescription>
            궁금한 점을 자유롭게 질문해주세요
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="content" className="block text-sm font-medium mb-2">
              질문 내용 <span className="text-red-500">*</span>
            </label>
            <Textarea
              id="content"
              placeholder="질문을 입력하세요..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={4}
              required
              className="resize-none"
              maxLength={500}
            />
            <p className="text-xs text-gray-500 mt-1 text-right">
              {content.length}/500
            </p>
          </div>

          <div>
            <label htmlFor="author" className="block text-sm font-medium mb-2">
              이름 (선택사항)
            </label>
            <Input
              id="author"
              type="text"
              placeholder="익명으로 질문하려면 비워두세요"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              maxLength={50}
            />
          </div>

          <div className="flex gap-2 justify-end pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              취소
            </Button>
            <Button
              type="submit"
              disabled={!content.trim() || isSubmitting}
            >
              {isSubmitting ? '작성 중...' : '질문 작성'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}


