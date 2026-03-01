import { useState } from 'react'
import { createVariant } from '@/api/variants'
import { useContentStore } from '@/store/contentStore'
import type { Question, Variant } from '@/types/game'

interface QuestionEditorProps {
  question: Question
  variants: Variant[]
}

export default function QuestionEditor({ question, variants }: QuestionEditorProps) {
  const { addVariant } = useContentStore()
  const [variantText, setVariantText] = useState('')
  const [isCorrect, setIsCorrect] = useState(false)
  const [adding, setAdding] = useState(false)
  const [expanded, setExpanded] = useState(false)

  async function handleAddVariant(e: React.FormEvent) {
    e.preventDefault()
    if (!variantText.trim()) return
    setAdding(true)
    try {
      const v = await createVariant(question.id, variantText.trim(), isCorrect)
      addVariant(question.id, {
        id: v.id,
        questionId: v.question_id,
        text: v.text,
        isCorrect: v.is_correct,
      })
      setVariantText('')
      setIsCorrect(false)
    } finally {
      setAdding(false)
    }
  }

  return (
    <div className="bg-gray-800 rounded-xl overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full text-left px-5 py-4 flex items-center justify-between hover:bg-gray-750 transition"
      >
        <div>
          <p className="font-medium">{question.text}</p>
          <p className="text-xs text-gray-500 mt-0.5">
            {question.type} · {variants.length} variant(s)
          </p>
        </div>
        <span className="text-gray-500">{expanded ? '▲' : '▼'}</span>
      </button>

      {expanded && (
        <div className="px-5 pb-4 space-y-3 border-t border-gray-700">
          <div className="space-y-1 mt-3">
            {variants.map((v) => (
              <div
                key={v.id}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${
                  v.isCorrect ? 'bg-green-900 text-green-200' : 'bg-gray-700 text-gray-300'
                }`}
              >
                <span>{v.isCorrect ? '✓' : '○'}</span>
                <span>{v.text}</span>
              </div>
            ))}
          </div>

          <form onSubmit={handleAddVariant} className="flex gap-2">
            <input
              type="text"
              value={variantText}
              onChange={(e) => setVariantText(e.target.value)}
              placeholder="Add variant..."
              className="flex-1 bg-gray-700 border border-gray-600 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-purple-500"
            />
            <label className="flex items-center gap-1 text-sm text-gray-400 cursor-pointer">
              <input
                type="checkbox"
                checked={isCorrect}
                onChange={(e) => setIsCorrect(e.target.checked)}
                className="accent-green-500"
              />
              Correct
            </label>
            <button
              type="submit"
              disabled={adding}
              className="bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white text-sm px-3 py-1.5 rounded-lg transition"
            >
              Add
            </button>
          </form>
        </div>
      )}
    </div>
  )
}
