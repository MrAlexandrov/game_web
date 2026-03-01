import type { Player } from '@/types/game'
import Leaderboard from '@/components/Leaderboard/Leaderboard'

interface LeaderboardSlideProps {
  players: Player[]
}

export default function LeaderboardSlide({ players }: LeaderboardSlideProps) {
  return (
    <div className="flex flex-col h-full p-12">
      <h1 className="text-5xl font-bold text-center text-yellow-400 mb-10">
        🏆 Leaderboard
      </h1>
      <div className="flex-1 overflow-hidden">
        <Leaderboard players={players} large />
      </div>
    </div>
  )
}
