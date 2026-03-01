import client from './client'
import type { ApiVariant } from '@/types/api'

export async function createVariant(
  questionId: string,
  text: string,
  isCorrect: boolean
): Promise<ApiVariant> {
  const res = await client.post<ApiVariant>(`/questions/${questionId}/variants`, {
    text,
    is_correct: isCorrect,
  })
  return res.data
}
