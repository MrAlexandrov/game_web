import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { submitAnswer } from '@/api/games'
import { useGameStore } from '@/store/gameStore'
import { usePlayerStore } from '@/store/playerStore'
import { useGameState } from '@/hooks/useGameState'
import { useGameSession } from '@/hooks/useGameSession'
import { useAnswerCount } from '@/hooks/useAnswerCount'
import QuestionCard from '@/components/Question/QuestionCard'
import VariantButton from '@/components/Question/VariantButton'
import AnsweredWaiting from './AnsweredWaiting'
import LoadingSpinner from '@/components/Feedback/LoadingSpinner'

export default function PlayerView() {
  const { gameId } = useParams<{ gameId: string }>()
  const navigate = useNavigate()

  const { sessionStatus, currentState } = useGameStore()
  const { playerId, hasAnswered, lastAnswerCorrect, setHasAnswered, setLastAnswerCorrect, resetAnswer } =
    usePlayerStore()

  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const interval = hasAnswered ? 3000 : 2000
  useGameState({ gameId: gameId ?? null, interval })
  useGameSession({ gameId: gameId ?? null, interval: 3000 })
  useAnswerCount()

  // Reset answer state when question changes
  const questionId = currentState?.question.id
  useEffect(() => {
    resetAnswer()
    setSelectedVariantId(null)
  }, [questionId]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (sessionStatus === 'finished') {
      navigate(`/game/${gameId}/results`)
    }
  }, [sessionStatus, gameId, navigate])

  async function handleAnswer(variantId: string) {
    if (!playerId || !gameId || submitting) return
    setSelectedVariantId(variantId)
    setSubmitting(true)
    try {
      const res = await submitAnswer(gameId, playerId, variantId)
      setHasAnswered(true)
      setLastAnswerCorrect(res.correct)
    } catch {
      setSelectedVariantId(null)
    } finally {
      setSubmitting(false)
    }
  }

  if (!currentState) {
    return <LoadingSpinner size="lg" label="Loading question..." />
  }

  if (hasAnswered) {
    return (
      <div className="space-y-4">
        <QuestionCard
          text={currentState.question.text}
          questionIndex={currentState.questionIndex}
          totalQuestions={currentState.totalQuestions}
        />
        <AnsweredWaiting correct={lastAnswerCorrect} />
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <QuestionCard
        text={currentState.question.text}
        questionIndex={currentState.questionIndex}
        totalQuestions={currentState.totalQuestions}
      />
      <div className="grid gap-3">
        {currentState.variants.map((v) => (
          <VariantButton
            key={v.id}
            text={v.text}
            state={selectedVariantId === v.id ? 'selected' : 'idle'}
            disabled={submitting}
            onClick={() => handleAnswer(v.id)}
          />
        ))}
      </div>
    </div>
  )
}
