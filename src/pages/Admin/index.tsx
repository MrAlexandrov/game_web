import { Link } from 'react-router-dom'

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-purple-400">Admin Dashboard</h1>
        <p className="text-gray-400 mt-1">Manage content and run games</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          to="/admin/content"
          className="bg-gray-800 hover:bg-gray-700 rounded-2xl p-6 block transition group"
        >
          <div className="text-4xl mb-3">📚</div>
          <h2 className="text-xl font-bold group-hover:text-purple-400 transition">Content Manager</h2>
          <p className="text-gray-400 text-sm mt-1">Create and edit question packs</p>
        </Link>

        <Link
          to="/admin/game"
          className="bg-gray-800 hover:bg-gray-700 rounded-2xl p-6 block transition group"
        >
          <div className="text-4xl mb-3">🎮</div>
          <h2 className="text-xl font-bold group-hover:text-purple-400 transition">Game Control</h2>
          <p className="text-gray-400 text-sm mt-1">Create and manage game sessions</p>
        </Link>
      </div>
    </div>
  )
}
