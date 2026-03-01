// Raw API response shapes matching the backend

export interface ApiPack {
  id: string
  name: string
  description?: string
}

export interface ApiQuestion {
  id: string
  pack_id: string
  text: string
  type: 'multiple_choice' | 'free_text'
  time_limit_seconds?: number
}

export interface ApiVariant {
  id: string
  question_id: string
  text: string
  is_correct: boolean
}

export interface ApiPlayer {
  id: string
  name: string
  score: number
}

export interface ApiGameSession {
  id: string
  pack_id: string
  status: 'waiting' | 'in_progress' | 'finished'
  current_question_index?: number
}

export interface ApiGameState {
  question: ApiQuestion
  variants: ApiVariant[]
  question_index: number
  total_questions: number
}

export interface ApiGameResults {
  game_id: string
  status: 'waiting' | 'in_progress' | 'finished'
  players: ApiPlayer[]
  pack_id?: string
}

export interface ApiSubmitAnswerResponse {
  correct: boolean
  score_delta: number
}

export interface ApiCreateGameResponse {
  game_id: string
}

export interface ApiAddPlayerResponse {
  player_id: string
}
