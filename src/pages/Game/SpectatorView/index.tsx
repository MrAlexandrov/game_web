import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useGameStore } from '@/store/gameStore'
import { useGameState } from '@/hooks/useGameState'
import { useGameSession } from '@/hooks/useGameSession'
import QuestionCard from '@/components/Question/QuestionCard'
import VariantButton from '@/components/Question/VariantButton'
import Leaderboard from '@/components/Leaderboard/Leaderboard'
import LoadingSpinner from '@/components/Feedback/LoadingSpinner'

export default function SpectatorView() {
  const { gameId } = useParams<{ gameId: string }>()
  const navigate = useNavigate()
  const { sessionStatus, currentState, players } = useGameStore()

  useGameState({ gameId: gameId ?? null, interval: 2000 })
  useGameSession({ gameId: gameId ?? null, interval: 3000 })

  useEffect(() => {
    if (sessionStatus === 'finished') {
      navigate(`/game/${gameId}/results`)
    }
  }, [sessionStatus, gameId, navigate])

  if (!currentState) {
    return <LoadingSpinner size="lg" label="Waiting for game..." />
  }

  return (
    <div className="space-y-6">
      <QuestionCard
        text={currentState.question.text}
        questionIndex={currentState.questionIndex}
        totalQuestions={currentState.totalQuestions}
      />

      <div className="grid gap-3">
        {currentState.variants.map((v) => (
          <VariantButton key={v.id} text={v.text} disabled />
        ))}
      </div>

      <div className="bg-gray-800 rounded-2xl p-4">
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
          Live Scores
        </h2>
        <Leaderboard players={players} />
      </div>
    </div>
  )
}
