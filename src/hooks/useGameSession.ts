import { useCallback } from 'react'
import { getGameResults } from '@/api/games'
import { useGameStore } from '@/store/gameStore'
import { usePolling } from './usePolling'
import type { Player } from '@/types/game'
import type { ApiPlayer } from '@/types/api'

function mapPlayer(api: ApiPlayer): Player {
  return { id: api.id, name: api.name, score: api.score }
}

interface UseGameSessionOptions {
  gameId: string | null
  interval?: number
  enabled?: boolean
}

export function useGameSession({
  gameId,
  interval = 3000,
  enabled = true,
}: UseGameSessionOptions) {
  const { setPlayers, setSessionStatus } = useGameStore()

  const poll = useCallback(async () => {
    if (!gameId) return
    const results = await getGameResults(gameId)
    setSessionStatus(results.status)
    setPlayers(results.players.map(mapPlayer))
  }, [gameId, setPlayers, setSessionStatus])

  usePolling(poll, { interval, enabled: enabled && !!gameId })
}
