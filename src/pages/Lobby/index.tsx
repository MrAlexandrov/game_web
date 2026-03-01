import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useGameStore } from '@/store/gameStore'
import { usePlayerStore } from '@/store/playerStore'
import { useGameSession } from '@/hooks/useGameSession'
import PlayerList from '@/components/PlayerList/PlayerList'
import LoadingSpinner from '@/components/Feedback/LoadingSpinner'

export default function Lobby() {
  const { gameId } = useParams<{ gameId: string }>()
  const navigate = useNavigate()
  const { sessionStatus, players } = useGameStore()
  const { role, playerId } = usePlayerStore()

  useGameSession({ gameId: gameId ?? null, interval: 3000 })

  // Navigate when game starts
  useEffect(() => {
    if (sessionStatus === 'in_progress') {
      if (role === 'player') navigate(`/game/${gameId}/player`)
      else navigate(`/game/${gameId}/spectator`)
    }
    if (sessionStatus === 'finished') {
      navigate(`/game/${gameId}/results`)
    }
  }, [sessionStatus, gameId, role, navigate])

  const playerInGame = players.find((p) => p.id === playerId)

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-purple-400 mb-1">Waiting Room</h1>
        <p className="text-gray-400 text-sm">
          Game ID: <span className="font-mono text-gray-300">{gameId}</span>
        </p>
      </div>

      <div className="bg-gray-800 rounded-2xl p-6 text-center">
        <LoadingSpinner size="lg" label="Waiting for the host to start the game..." />
      </div>

      {playerInGame && (
        <div className="bg-purple-900 border border-purple-700 rounded-xl px-4 py-3 text-sm text-center">
          You joined as <span className="font-bold text-purple-200">{playerInGame.name}</span>
        </div>
      )}

      <PlayerList players={players} title="Players in lobby" />
    </div>
  )
}
