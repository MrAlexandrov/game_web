import client from './client'
import type { ApiQuestion } from '@/types/api'

export async function getQuestion(questionId: string): Promise<ApiQuestion> {
  const res = await client.get<ApiQuestion>(`/questions/${questionId}`)
  return res.data
}

export async function createQuestion(
  packId: string,
  text: string,
  type: 'multiple_choice' | 'free_text',
  timeLimitSeconds?: number
): Promise<ApiQuestion> {
  const res = await client.post<ApiQuestion>(`/packs/${packId}/questions`, {
    text,
    type,
    time_limit_seconds: timeLimitSeconds,
  })
  return res.data
}
