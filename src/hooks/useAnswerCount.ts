import { useRef, useEffect } from 'react'
import { useGameStore } from '@/store/gameStore'
import type { Player } from '@/types/game'

/**
 * Derives answeredCount from score deltas.
 * When question changes, snapshots each player's score.
 * On each poll, counts players whose score changed (answered correctly).
 * This undercounts by incorrect answerers, which is acceptable.
 * Future: replace with a direct API count or WebSocket event.
 */
export function useAnswerCount() {
  const { currentState, players, setAnsweredCount } = useGameStore()
  const scoreSnapshot = useRef<Record<string, number>>({})
  const lastQuestionId = useRef<string | null>(null)

  // Snapshot scores when question changes
  useEffect(() => {
    const questionId = currentState?.question.id ?? null
    if (questionId !== lastQuestionId.current) {
      lastQuestionId.current = questionId
      const snapshot: Record<string, number> = {}
      for (const p of players) {
        snapshot[p.id] = p.score
      }
      scoreSnapshot.current = snapshot
      setAnsweredCount(0)
    }
  }, [currentState?.question.id, players, setAnsweredCount])

  // Count players who scored higher than snapshot
  useEffect(() => {
    const snapshot = scoreSnapshot.current
    if (Object.keys(snapshot).length === 0) return

    const count = players.filter((p: Player) => p.score > (snapshot[p.id] ?? 0)).length
    setAnsweredCount(count)
  }, [players, setAnsweredCount])
}
