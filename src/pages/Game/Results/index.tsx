import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useGameStore } from '@/store/gameStore'
import { usePlayerStore } from '@/store/playerStore'
import { useGameSession } from '@/hooks/useGameSession'
import Leaderboard from '@/components/Leaderboard/Leaderboard'
import LoadingSpinner from '@/components/Feedback/LoadingSpinner'

export default function GameResults() {
  const { gameId } = useParams<{ gameId: string }>()
  const navigate = useNavigate()
  const { players, sessionStatus } = useGameStore()
  const { playerId } = usePlayerStore()

  useGameSession({ gameId: gameId ?? null, interval: 5000 })

  useEffect(() => {
    if (sessionStatus === 'in_progress') {
      navigate(`/game/${gameId}/player`)
    }
  }, [sessionStatus, gameId, navigate])

  if (players.length === 0) {
    return <LoadingSpinner size="lg" label="Loading results..." />
  }

  const sorted = [...players].sort((a, b) => b.score - a.score)
  const winner = sorted[0]
  const myPlayer = players.find((p) => p.id === playerId)
  const myRank = sorted.findIndex((p) => p.id === playerId) + 1

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="text-6xl mb-3">🏆</div>
        <h1 className="text-3xl font-bold text-yellow-400">Game Over!</h1>
        {winner && <p className="text-gray-300 mt-1">Winner: <span className="font-bold text-white">{winner.name}</span></p>}
      </div>

      {myPlayer && (
        <div className="bg-purple-900 border border-purple-700 rounded-xl px-4 py-3 text-center">
          <p className="text-sm text-purple-300">Your result</p>
          <p className="text-2xl font-bold text-white">{myPlayer.name}</p>
          <p className="text-purple-200">
            Rank #{myRank} · {myPlayer.score} points
          </p>
        </div>
      )}

      <div className="bg-gray-800 rounded-2xl p-4">
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
          Final Standings
        </h2>
        <Leaderboard players={players} highlightId={playerId ?? undefined} />
      </div>

      <div className="text-center">
        <button
          onClick={() => navigate('/')}
          className="bg-purple-600 hover:bg-purple-500 text-white font-semibold px-8 py-3 rounded-xl transition"
        >
          Back to Home
        </button>
      </div>
    </div>
  )
}
