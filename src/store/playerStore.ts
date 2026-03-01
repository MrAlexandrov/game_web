import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Role } from '@/types/roles'

interface PlayerStore {
  playerId: string | null
  playerName: string | null
  role: Role | null
  gameId: string | null
  hasAnswered: boolean
  lastAnswerCorrect: boolean | null

  setPlayer: (id: string, name: string) => void
  setRole: (role: Role) => void
  setGameId: (id: string | null) => void
  setHasAnswered: (answered: boolean) => void
  setLastAnswerCorrect: (correct: boolean | null) => void
  resetAnswer: () => void
  reset: () => void
}

export const usePlayerStore = create<PlayerStore>()(
  persist(
    (set) => ({
      playerId: null,
      playerName: null,
      role: null,
      gameId: null,
      hasAnswered: false,
      lastAnswerCorrect: null,

      setPlayer: (id, name) => set({ playerId: id, playerName: name }),
      setRole: (role) => set({ role }),
      setGameId: (id) => set({ gameId: id }),
      setHasAnswered: (answered) => set({ hasAnswered: answered }),
      setLastAnswerCorrect: (correct) => set({ lastAnswerCorrect: correct }),
      resetAnswer: () => set({ hasAnswered: false, lastAnswerCorrect: null }),
      reset: () =>
        set({
          playerId: null,
          playerName: null,
          role: null,
          gameId: null,
          hasAnswered: false,
          lastAnswerCorrect: null,
        }),
    }),
    {
      name: 'quiz-player-store',
      partialize: (state) => ({
        playerId: state.playerId,
        playerName: state.playerName,
        role: state.role,
        gameId: state.gameId,
      }),
    }
  )
)
