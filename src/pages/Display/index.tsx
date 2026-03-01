import { useEffect, useRef, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useGameStore } from '@/store/gameStore'
import { useGameState } from '@/hooks/useGameState'
import { useGameSession } from '@/hooks/useGameSession'
import { useAnswerCount } from '@/hooks/useAnswerCount'
import QuestionSlide from './QuestionSlide'
import LeaderboardSlide from './LeaderboardSlide'
import LoadingSpinner from '@/components/Feedback/LoadingSpinner'
import AnswerProgress from '@/components/AnswerProgress/AnswerProgress'

type Slide = 'question' | 'leaderboard' | 'waiting'

export default function DisplayPage() {
  const { gameId } = useParams<{ gameId: string }>()
  const navigate = useNavigate()
  const { sessionStatus, currentState, players, answeredCount } = useGameStore()
  const [slide, setSlide] = useState<Slide>('waiting')
  const prevQuestionId = useRef<string | null>(null)

  // Display never pauses polling on tab hide (TV always visible)
  useGameState({ gameId: gameId ?? null, interval: 2000, pauseWhenHidden: false })
  useGameSession({ gameId: gameId ?? null, interval: 3000 })
  useAnswerCount()

  useEffect(() => {
    if (sessionStatus === 'finished') {
      navigate(`/game/${gameId}/results`)
      return
    }

    if (sessionStatus === 'waiting') {
      setSlide('waiting')
      return
    }

    if (!currentState) return

    const questionId = currentState.question.id
    if (questionId !== prevQuestionId.current) {
      // New question: show leaderboard briefly then question
      if (prevQuestionId.current !== null) {
        setSlide('leaderboard')
        setTimeout(() => setSlide('question'), 4000)
      } else {
        setSlide('question')
      }
      prevQuestionId.current = questionId
    }
  }, [currentState?.question.id, sessionStatus]) // eslint-disable-line react-hooks/exhaustive-deps

  if (slide === 'waiting' || !currentState) {
    return (
      <div className="flex flex-col items-center justify-center h-full space-y-6">
        <h1 className="text-6xl font-bold text-purple-400">Quiz Game</h1>
        <p className="text-2xl text-gray-400">
          {sessionStatus === 'waiting' ? 'Waiting for host to start...' : 'Connecting...'}
        </p>
        <LoadingSpinner size="lg" />
        <p className="text-lg text-gray-600 font-mono">{gameId}</p>
      </div>
    )
  }

  if (slide === 'leaderboard') {
    return (
      <div className="h-full">
        <LeaderboardSlide players={players} />
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1">
        <QuestionSlide state={currentState} />
      </div>
      <div className="px-12 pb-6">
        <AnswerProgress answered={answeredCount} total={players.length} />
      </div>
    </div>
  )
}
