import type { Player } from '@/types/game'

interface LeaderboardProps {
  players: Player[]
  highlightId?: string
  large?: boolean
}

export default function Leaderboard({ players, highlightId, large = false }: LeaderboardProps) {
  const sorted = [...players].sort((a, b) => b.score - a.score)

  return (
    <div className="space-y-2">
      {sorted.map((player, idx) => (
        <div
          key={player.id}
          className={`
            flex items-center gap-3 px-4 py-3 rounded-xl
            ${player.id === highlightId ? 'bg-purple-800 border border-purple-500' : 'bg-gray-800'}
            ${large ? 'text-2xl py-4' : 'text-base'}
          `}
        >
          <span className={`font-bold text-gray-400 w-8 ${large ? 'text-2xl' : 'text-sm'}`}>
            #{idx + 1}
          </span>
          <span className="flex-1 font-medium">{player.name}</span>
          <span className={`font-bold text-yellow-400 ${large ? 'text-3xl' : 'text-lg'}`}>
            {player.score}
          </span>
        </div>
      ))}
      {sorted.length === 0 && (
        <p className="text-gray-500 text-center py-4">No players yet</p>
      )}
    </div>
  )
}
