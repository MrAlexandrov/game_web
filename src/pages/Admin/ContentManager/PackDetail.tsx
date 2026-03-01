import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getPack } from '@/api/packs'
import { createQuestion } from '@/api/questions'
import { useContentStore } from '@/store/contentStore'
import QuestionEditor from './QuestionEditor'
import LoadingSpinner from '@/components/Feedback/LoadingSpinner'

export default function PackDetail() {
  const { packId } = useParams<{ packId: string }>()
  const { packs, questions, variants, setQuestions, addQuestion } = useContentStore()

  const [loading, setLoading] = useState(true)
  const [creating, setCreating] = useState(false)
  const [newText, setNewText] = useState('')
  const [newType, setNewType] = useState<'multiple_choice' | 'free_text'>('multiple_choice')
  const [showForm, setShowForm] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const pack = packs.find((p) => p.id === packId)
  const packQuestions = questions[packId ?? ''] ?? []

  useEffect(() => {
    if (!packId) return
    // Load pack info if not cached
    if (!pack) {
      getPack(packId).catch(console.error)
    }
    // Questions come from the pack detail endpoint (reuse questions store)
    setLoading(false)
  }, [packId, pack, setQuestions])

  async function handleCreateQuestion(e: React.FormEvent) {
    e.preventDefault()
    if (!newText.trim() || !packId) return
    setCreating(true)
    setError(null)
    try {
      const q = await createQuestion(packId, newText.trim(), newType)
      addQuestion(packId, {
        id: q.id,
        packId: q.pack_id,
        text: q.text,
        type: q.type,
        timeLimitSeconds: q.time_limit_seconds,
      })
      setNewText('')
      setShowForm(false)
    } catch {
      setError('Failed to create question')
    } finally {
      setCreating(false)
    }
  }

  if (loading) return <LoadingSpinner size="lg" label="Loading..." />

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm text-gray-400">
        <Link to="/admin/content" className="hover:text-white transition">Packs</Link>
        <span>/</span>
        <span className="text-white">{pack?.name ?? packId}</span>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-purple-400">{pack?.name ?? 'Pack'}</h1>
          {pack?.description && <p className="text-gray-400 text-sm">{pack.description}</p>}
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-purple-600 hover:bg-purple-500 text-white font-semibold px-4 py-2 rounded-xl transition"
        >
          + Add Question
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleCreateQuestion} className="bg-gray-800 rounded-2xl p-4 space-y-3">
          <textarea
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            placeholder="Question text..."
            rows={3}
            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500 resize-none"
          />
          <select
            value={newType}
            onChange={(e) => setNewType(e.target.value as 'multiple_choice' | 'free_text')}
            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
          >
            <option value="multiple_choice">Multiple Choice</option>
            <option value="free_text">Free Text</option>
          </select>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={creating}
              className="bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white px-4 py-2 rounded-lg transition"
            >
              {creating ? 'Adding...' : 'Add Question'}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-gray-400 hover:text-white px-4 py-2 rounded-lg transition"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="space-y-2">
        {packQuestions.map((q) => (
          <QuestionEditor
            key={q.id}
            question={q}
            variants={variants[q.id] ?? []}
          />
        ))}
        {packQuestions.length === 0 && (
          <p className="text-gray-500 text-center py-8">No questions yet. Add one!</p>
        )}
      </div>
    </div>
  )
}
