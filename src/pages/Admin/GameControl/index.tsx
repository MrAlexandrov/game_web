import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getPacks } from '@/api/packs'
import { createGame } from '@/api/games'
import { useContentStore } from '@/store/contentStore'
import LoadingSpinner from '@/components/Feedback/LoadingSpinner'

export default function GameControl() {
  const navigate = useNavigate()
  const { packs, setPacks } = useContentStore()
  const [loading, setLoading] = useState(true)
  const [creating, setCreating] = useState(false)
  const [selectedPack, setSelectedPack] = useState('')
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    getPacks()
      .then((data) =>
        setPacks(data.map((p) => ({ id: p.id, name: p.name, description: p.description })))
      )
      .finally(() => setLoading(false))
  }, [setPacks])

  async function handleCreateGame(e: React.FormEvent) {
    e.preventDefault()
    if (!selectedPack) { setError('Select a pack'); return }
    setCreating(true)
    setError(null)
    try {
      const res = await createGame(selectedPack)
      navigate(`/admin/game/${res.game_id}`)
    } catch {
      setError('Failed to create game')
    } finally {
      setCreating(false)
    }
  }

  if (loading) return <LoadingSpinner size="lg" label="Loading packs..." />

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-purple-400">Game Control</h1>
        <p className="text-gray-400 text-sm">Create a new game session</p>
      </div>

      <form onSubmit={handleCreateGame} className="bg-gray-800 rounded-2xl p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Question Pack</label>
          {packs.length === 0 ? (
            <p className="text-yellow-500 text-sm">
              No packs available.{' '}
              <a href="/admin/content" className="underline hover:text-yellow-300">
                Create a pack first
              </a>
            </p>
          ) : (
            <select
              value={selectedPack}
              onChange={(e) => setSelectedPack(e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-purple-500"
            >
              <option value="">Select a pack...</option>
              {packs.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          )}
        </div>

        {error && <p className="text-red-400 text-sm">{error}</p>}

        <button
          type="submit"
          disabled={creating || packs.length === 0}
          className="w-full bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition"
        >
          {creating ? <LoadingSpinner size="sm" /> : 'Create Game'}
        </button>
      </form>
    </div>
  )
}
