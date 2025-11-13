import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Question } from '@/types/database'
import type { RealtimeChannel } from '@supabase/supabase-js'

export function useRealtimeQuestions(sessionId: string | null) {
  const [questions, setQuestions] = useState<Question[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!sessionId) return

    let channel: RealtimeChannel

    const setupRealtimeSubscription = async () => {
      // 초기 데이터 로드
      const { data, error } = await supabase
        .from('questions')
        .select('*')
        .eq('session_id', sessionId)
        .neq('status', 'hidden')
        .order('upvotes', { ascending: false })
        .order('created_at', { ascending: false })

      if (!error && data) {
        setQuestions(data)
      }
      setLoading(false)

      // Realtime 구독 설정
      channel = supabase
        .channel(`questions:${sessionId}`)
        .on(
          'postgres_changes',
          {
            event: 'INSERT',
            schema: 'public',
            table: 'questions',
            filter: `session_id=eq.${sessionId}`,
          },
          (payload) => {
            const newQuestion = payload.new as Question
            if (newQuestion.status !== 'hidden') {
              setQuestions((prev) => {
                // 중복 방지
                if (prev.some((q) => q.id === newQuestion.id)) return prev
                return [newQuestion, ...prev].sort((a, b) =>
                  b.upvotes - a.upvotes ||
                  new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
                )
              })
            }
          }
        )
        .on(
          'postgres_changes',
          {
            event: 'UPDATE',
            schema: 'public',
            table: 'questions',
            filter: `session_id=eq.${sessionId}`,
          },
          (payload) => {
            const updatedQuestion = payload.new as Question
            setQuestions((prev) => {
              // 숨김 처리된 질문 제거
              if (updatedQuestion.status === 'hidden') {
                return prev.filter((q) => q.id !== updatedQuestion.id)
              }

              // 기존 질문 업데이트
              return prev.map((q) =>
                q.id === updatedQuestion.id ? updatedQuestion : q
              ).sort((a, b) =>
                b.upvotes - a.upvotes ||
                new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
              )
            })
          }
        )
        .on(
          'postgres_changes',
          {
            event: 'DELETE',
            schema: 'public',
            table: 'questions',
            filter: `session_id=eq.${sessionId}`,
          },
          (payload) => {
            const deletedQuestion = payload.old as Question
            setQuestions((prev) =>
              prev.filter((q) => q.id !== deletedQuestion.id)
            )
          }
        )
        .subscribe()
    }

    setupRealtimeSubscription()

    // 정리 함수
    return () => {
      if (channel) {
        supabase.removeChannel(channel)
      }
    }
  }, [sessionId])

  return { questions, loading, setQuestions }
}


