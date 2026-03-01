import type { Player } from '@/types/game'

interface PlayerListProps {
  players: Player[]
  title?: string
}

export default function PlayerList({ players, title = 'Players' }: PlayerListProps) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
        {title} ({players.length})
      </h3>
      <div className="space-y-2">
        {players.map((p) => (
          <div key={p.id} className="flex items-center gap-2 bg-gray-800 px-4 py-2 rounded-lg">
            <div className="w-2 h-2 rounded-full bg-green-400" />
            <span>{p.name}</span>
          </div>
        ))}
        {players.length === 0 && (
          <p className="text-gray-500 text-sm">Waiting for players...</p>
        )}
      </div>
    </div>
  )
}
