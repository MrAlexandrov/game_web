import { create } from 'zustand'
import type { Pack, Question, Variant } from '@/types/game'

interface ContentStore {
  packs: Pack[]
  questions: Record<string, Question[]>  // keyed by packId
  variants: Record<string, Variant[]>    // keyed by questionId

  setPacks: (packs: Pack[]) => void
  setQuestions: (packId: string, questions: Question[]) => void
  setVariants: (questionId: string, variants: Variant[]) => void
  addPack: (pack: Pack) => void
  addQuestion: (packId: string, question: Question) => void
  addVariant: (questionId: string, variant: Variant) => void
}

export const useContentStore = create<ContentStore>((set) => ({
  packs: [],
  questions: {},
  variants: {},

  setPacks: (packs) => set({ packs }),
  setQuestions: (packId, questions) =>
    set((s) => ({ questions: { ...s.questions, [packId]: questions } })),
  setVariants: (questionId, variants) =>
    set((s) => ({ variants: { ...s.variants, [questionId]: variants } })),
  addPack: (pack) => set((s) => ({ packs: [...s.packs, pack] })),
  addQuestion: (packId, question) =>
    set((s) => ({
      questions: {
        ...s.questions,
        [packId]: [...(s.questions[packId] ?? []), question],
      },
    })),
  addVariant: (questionId, variant) =>
    set((s) => ({
      variants: {
        ...s.variants,
        [questionId]: [...(s.variants[questionId] ?? []), variant],
      },
    })),
}))
