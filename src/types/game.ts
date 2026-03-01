export interface Pack {
  id: string
  name: string
  description?: string
}

export interface Question {
  id: string
  packId: string
  text: string
  type: 'multiple_choice' | 'free_text'
  timeLimitSeconds?: number
}

export interface Variant {
  id: string
  questionId: string
  text: string
  isCorrect: boolean
}

export interface Player {
  id: string
  name: string
  score: number
}

export type GameStatus = 'waiting' | 'in_progress' | 'finished'

export interface GameSession {
  id: string
  packId: string
  status: GameStatus
  currentQuestionIndex?: number
}

export interface GameState {
  question: Question
  variants: Variant[]
  questionIndex: number
  totalQuestions: number
}

export interface GameResults {
  gameId: string
  status: GameStatus
  players: Player[]
}

export interface GameObserver {
  onQuestionChanged?(q: Question): void
  onPlayerAnswered?(playerId: string): void  // future WebSocket/SSE event
  onGameFinished?(): void
}
