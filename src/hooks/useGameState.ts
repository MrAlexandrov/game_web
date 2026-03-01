import { useCallback } from 'react'
import { getGameState } from '@/api/games'
import { useGameStore } from '@/store/gameStore'
import { usePolling } from './usePolling'
import type { GameState } from '@/types/game'
import type { ApiGameState } from '@/types/api'

function mapGameState(api: ApiGameState): GameState {
  return {
    question: {
      id: api.question.id,
      packId: api.question.pack_id,
      text: api.question.text,
      type: api.question.type,
      timeLimitSeconds: api.question.time_limit_seconds,
    },
    variants: api.variants.map((v) => ({
      id: v.id,
      questionId: v.question_id,
      text: v.text,
      isCorrect: v.is_correct,
    })),
    questionIndex: api.question_index,
    totalQuestions: api.total_questions,
  }
}

interface UseGameStateOptions {
  gameId: string | null
  interval?: number
  enabled?: boolean
  pauseWhenHidden?: boolean
}

export function useGameState({
  gameId,
  interval = 2000,
  enabled = true,
  pauseWhenHidden = true,
}: UseGameStateOptions) {
  const { setCurrentState, setSessionStatus } = useGameStore()

  const poll = useCallback(async () => {
    if (!gameId) return
    const state = await getGameState(gameId)
    if (state === null) {
      setSessionStatus('finished')
      setCurrentState(null)
    } else {
      setCurrentState(mapGameState(state))
    }
  }, [gameId, setCurrentState, setSessionStatus])

  usePolling(poll, { interval, enabled: enabled && !!gameId, pauseWhenHidden })
}
