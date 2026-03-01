interface QuestionCardProps {
  text: string
  questionIndex: number
  totalQuestions: number
  large?: boolean
}

export default function QuestionCard({
  text,
  questionIndex,
  totalQuestions,
  large = false,
}: QuestionCardProps) {
  return (
    <div className="bg-gray-800 rounded-2xl p-6 shadow-lg">
      <div className="text-sm text-gray-400 mb-2">
        Question {questionIndex + 1} / {totalQuestions}
      </div>
      <p className={large ? 'text-4xl font-bold leading-tight' : 'text-xl font-semibold'}>
        {text}
      </p>
    </div>
  )
}
