import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { startGame } from '@/api/games'
import { useGameStore } from '@/store/gameStore'
import { useGameState } from '@/hooks/useGameState'
import { useGameSession } from '@/hooks/useGameSession'
import { useAnswerCount } from '@/hooks/useAnswerCount'
import PlayerList from '@/components/PlayerList/PlayerList'
import Leaderboard from '@/components/Leaderboard/Leaderboard'
import AnswerProgress from '@/components/AnswerProgress/AnswerProgress'
import QuestionCard from '@/components/Question/QuestionCard'
import LoadingSpinner from '@/components/Feedback/LoadingSpinner'

export default function ActiveGame() {
  const { gameId } = useParams<{ gameId: string }>()
  const navigate = useNavigate()
  const { sessionStatus, currentState, players, answeredCount } = useGameStore()
  const [starting, setStarting] = useState(false)
  const [startError, setStartError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  useGameState({ gameId: gameId ?? null, interval: 2000 })
  useGameSession({ gameId: gameId ?? null, interval: 2000 })
  useAnswerCount()

  useEffect(() => {
    if (sessionStatus === 'finished') {
      navigate(`/game/${gameId}/results`)
    }
  }, [sessionStatus, gameId, navigate])

  async function handleStart() {
    if (!gameId) return
    setStarting(true)
    setStartError(null)
    try {
      await startGame(gameId)
    } catch {
      setStartError('Failed to start game. Ensure players have joined.')
    } finally {
      setStarting(false)
    }
  }

  function handleCopyId() {
    if (!gameId) return
    navigator.clipboard.writeText(gameId)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-purple-400">Active Game</h1>
        <div className="flex items-center gap-2 mt-1">
          <span className="font-mono text-gray-400 text-sm">{gameId}</span>
          <button
            onClick={handleCopyId}
            className="text-xs text-purple-400 hover:text-purple-300 transition"
          >
            {copied ? 'Copied!' : 'Copy ID'}
          </button>
          <a
            href={`/display/${gameId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-gray-500 hover:text-gray-300 transition"
          >
            Open Display →
          </a>
        </div>
      </div>

      {sessionStatus === 'waiting' && (
        <div className="space-y-4">
          <div className="bg-gray-800 rounded-2xl p-4">
            <p className="text-sm text-gray-400 mb-1">
              Share this game ID with players to join:
            </p>
            <div className="font-mono text-2xl text-purple-300 bg-gray-900 rounded-xl px-4 py-3 text-center tracking-widest">
              {gameId}
            </div>
          </div>

          <PlayerList players={players} title="Players joined" />

          {startError && <p className="text-red-400 text-sm">{startError}</p>}

          <button
            onClick={handleStart}
            disabled={starting || players.length === 0}
            className="w-full bg-green-600 hover:bg-green-500 disabled:opacity-50 text-white font-bold py-4 rounded-2xl text-lg transition"
          >
            {starting ? <LoadingSpinner size="sm" /> : `Start Game (${players.length} player${players.length !== 1 ? 's' : ''})`}
          </button>
        </div>
      )}

      {sessionStatus === 'in_progress' && currentState && (
        <div className="space-y-4">
          <QuestionCard
            text={currentState.question.text}
            questionIndex={currentState.questionIndex}
            totalQuestions={currentState.totalQuestions}
          />
          <AnswerProgress answered={answeredCount} total={players.length} />
          <div className="bg-gray-800 rounded-2xl p-4">
            <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
              Scores
            </h2>
            <Leaderboard players={players} />
          </div>
        </div>
      )}

      {!sessionStatus && <LoadingSpinner size="lg" label="Loading game..." />}
    </div>
  )
}
