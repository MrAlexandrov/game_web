import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getPacks, createPack } from '@/api/packs'
import { useContentStore } from '@/store/contentStore'
import LoadingSpinner from '@/components/Feedback/LoadingSpinner'

export default function ContentManager() {
  const { packs, setPacks, addPack } = useContentStore()
  const [loading, setLoading] = useState(true)
  const [creating, setCreating] = useState(false)
  const [newName, setNewName] = useState('')
  const [newDesc, setNewDesc] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    getPacks()
      .then((data) =>
        setPacks(
          data.map((p) => ({ id: p.id, name: p.name, description: p.description }))
        )
      )
      .finally(() => setLoading(false))
  }, [setPacks])

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    if (!newName.trim()) return
    setCreating(true)
    setError(null)
    try {
      const p = await createPack(newName.trim(), newDesc.trim() || undefined)
      addPack({ id: p.id, name: p.name, description: p.description })
      setNewName('')
      setNewDesc('')
      setShowForm(false)
    } catch {
      setError('Failed to create pack')
    } finally {
      setCreating(false)
    }
  }

  if (loading) return <LoadingSpinner size="lg" label="Loading packs..." />

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-purple-400">Question Packs</h1>
          <p className="text-gray-400 text-sm">{packs.length} packs</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-purple-600 hover:bg-purple-500 text-white font-semibold px-4 py-2 rounded-xl transition"
        >
          + New Pack
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="bg-gray-800 rounded-2xl p-4 space-y-3">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Pack name..."
            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
          />
          <input
            type="text"
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
            placeholder="Description (optional)..."
            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
          />
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={creating}
              className="bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white px-4 py-2 rounded-lg transition"
            >
              {creating ? 'Creating...' : 'Create'}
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
        {packs.map((pack) => (
          <Link
            key={pack.id}
            to={`/admin/content/${pack.id}`}
            className="block bg-gray-800 hover:bg-gray-700 rounded-xl px-5 py-4 transition group"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold group-hover:text-purple-400 transition">{pack.name}</p>
                {pack.description && (
                  <p className="text-gray-400 text-sm mt-0.5">{pack.description}</p>
                )}
              </div>
              <span className="text-gray-500 group-hover:text-purple-400 transition">→</span>
            </div>
          </Link>
        ))}
        {packs.length === 0 && (
          <p className="text-gray-500 text-center py-8">No packs yet. Create one!</p>
        )}
      </div>
    </div>
  )
}
