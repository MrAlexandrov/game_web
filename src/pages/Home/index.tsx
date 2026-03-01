import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { addPlayer } from '@/api/games'
import { usePlayerStore } from '@/store/playerStore'
import type { Role } from '@/types/roles'
import LoadingSpinner from '@/components/Feedback/LoadingSpinner'

export default function Home() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { setPlayer, setRole, setGameId } = usePlayerStore()

  const [gameId, setGameIdInput] = useState(searchParams.get('game') ?? '')
  const [name, setName] = useState('')
  const [role, setRoleInput] = useState<Role>('player')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Deep-link for display mode: ?role=display&game=<uuid>
  useEffect(() => {
    const r = searchParams.get('role') as Role | null
    if (r) setRoleInput(r)
    const g = searchParams.get('game')
    if (g && r === 'display') {
      setGameId(g)
      setRole('display')
      navigate(`/display/${g}`)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  async function handleJoin(e: React.FormEvent) {
    e.preventDefault()
    if (!gameId.trim()) { setError('Enter a game ID'); return }
    setError(null)
    setLoading(true)
    try {
      if (role === 'player') {
        if (!name.trim()) { setError('Enter your name'); setLoading(false); return }
        const res = await addPlayer(gameId.trim(), name.trim())
        setPlayer(res.player_id, name.trim())
        setRole('player')
        setGameId(gameId.trim())
        navigate(`/lobby/${gameId.trim()}`)
      } else if (role === 'spectator') {
        setRole('spectator')
        setGameId(gameId.trim())
        navigate(`/lobby/${gameId.trim()}`)
      } else if (role === 'display') {
        setRole('display')
        setGameId(gameId.trim())
        navigate(`/display/${gameId.trim()}`)
      } else {
        // host — go to admin game control
        navigate(`/admin/game/${gameId.trim()}`)
      }
    } catch {
      setError('Failed to join. Check the game ID and try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <div className="w-full max-w-md">
        <h1 className="text-4xl font-bold text-center mb-2 text-purple-400">Quiz Game</h1>
        <p className="text-gray-400 text-center mb-8">Join a game or manage content</p>

        <form onSubmit={handleJoin} className="bg-gray-800 rounded-2xl p-6 space-y-4 shadow-xl">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Game ID</label>
            <input
              type="text"
              value={gameId}
              onChange={(e) => setGameIdInput(e.target.value)}
              placeholder="Enter game ID..."
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Role</label>
            <select
              value={role}
              onChange={(e) => setRoleInput(e.target.value as Role)}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-purple-500"
            >
              <option value="player">Player</option>
              <option value="spectator">Spectator</option>
              <option value="display">Display (TV)</option>
              <option value="host">Host</option>
            </select>
          </div>

          {role === 'player' && (
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Your Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name..."
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
              />
            </div>
          )}

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition"
          >
            {loading ? <LoadingSpinner size="sm" /> : 'Join Game'}
          </button>
        </form>

        <div className="mt-4 text-center">
          <a href="/admin" className="text-gray-500 hover:text-gray-300 text-sm transition">
            Admin / Content Management →
          </a>
        </div>
      </div>
    </div>
  )
}
