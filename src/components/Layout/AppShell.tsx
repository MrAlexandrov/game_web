import { Outlet, Link, useNavigate } from 'react-router-dom'
import { usePlayerStore } from '@/store/playerStore'
import ErrorToast from '@/components/Feedback/ErrorToast'

export default function AppShell() {
  const { playerName, role, reset } = usePlayerStore()
  const navigate = useNavigate()

  function handleLeave() {
    reset()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      <header className="bg-gray-800 border-b border-gray-700 px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-purple-400 hover:text-purple-300">
          Quiz Game
        </Link>
        <div className="flex items-center gap-4 text-sm">
          {playerName && (
            <span className="text-gray-300">
              {playerName}{' '}
              <span className="text-gray-500">({role})</span>
            </span>
          )}
          <Link to="/admin" className="text-gray-400 hover:text-white transition">
            Admin
          </Link>
          {playerName && (
            <button
              onClick={handleLeave}
              className="text-red-400 hover:text-red-300 transition"
            >
              Leave
            </button>
          )}
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-6 max-w-4xl">
        <Outlet />
      </main>

      <ErrorToast />
    </div>
  )
}
