import { create } from 'zustand'
import type { GameStatus, GameState, Player } from '@/types/game'

interface GameStore {
  gameId: string | null
  sessionStatus: GameStatus | null
  currentState: GameState | null
  players: Player[]
  answeredCount: number

  setGameId: (id: string | null) => void
  setSessionStatus: (status: GameStatus | null) => void
  setCurrentState: (state: GameState | null) => void
  setPlayers: (players: Player[]) => void
  setAnsweredCount: (count: number) => void
  reset: () => void
}

export const useGameStore = create<GameStore>((set) => ({
  gameId: null,
  sessionStatus: null,
  currentState: null,
  players: [],
  answeredCount: 0,

  setGameId: (id) => set({ gameId: id }),
  setSessionStatus: (status) => set({ sessionStatus: status }),
  setCurrentState: (state) => set({ currentState: state }),
  setPlayers: (players) => set({ players }),
  setAnsweredCount: (count) => set({ answeredCount: count }),
  reset: () =>
    set({
      gameId: null,
      sessionStatus: null,
      currentState: null,
      players: [],
      answeredCount: 0,
    }),
}))
