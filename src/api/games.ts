import axios from 'axios'
import client from './client'
import type {
  ApiGameState,
  ApiGameResults,
  ApiSubmitAnswerResponse,
  ApiCreateGameResponse,
  ApiAddPlayerResponse,
} from '@/types/api'

export async function createGame(packId: string): Promise<ApiCreateGameResponse> {
  const res = await client.post<ApiCreateGameResponse>('/games', { pack_id: packId })
  return res.data
}

export async function addPlayer(gameId: string, name: string): Promise<ApiAddPlayerResponse> {
  const res = await client.post<ApiAddPlayerResponse>(`/games/${gameId}/players`, { name })
  return res.data
}

export async function startGame(gameId: string): Promise<void> {
  await client.post(`/games/${gameId}/start`)
}

/** Returns null when the game is finished (404 from backend) */
export async function getGameState(gameId: string): Promise<ApiGameState | null> {
  try {
    const res = await client.get<ApiGameState>(`/games/${gameId}/state`)
    return res.data
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return null
    }
    throw error
  }
}

export async function getGameResults(gameId: string): Promise<ApiGameResults> {
  const res = await client.get<ApiGameResults>(`/games/${gameId}/results`)
  return res.data
}

export async function submitAnswer(
  gameId: string,
  playerId: string,
  variantId?: string,
  textAnswer?: string
): Promise<ApiSubmitAnswerResponse> {
  const res = await client.post<ApiSubmitAnswerResponse>(`/games/${gameId}/answers`, {
    player_id: playerId,
    variant_id: variantId,
    text_answer: textAnswer,
  })
  return res.data
}
