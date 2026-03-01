interface AnswerProgressProps {
  answered: number
  total: number
}

export default function AnswerProgress({ answered, total }: AnswerProgressProps) {
  const pct = total > 0 ? Math.round((answered / total) * 100) : 0

  return (
    <div>
      <div className="flex justify-between text-sm text-gray-400 mb-1">
        <span>Answers received</span>
        <span>{answered} / {total}</span>
      </div>
      <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-purple-500 transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
