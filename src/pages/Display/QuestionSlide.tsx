import type { GameState } from '@/types/game'

interface QuestionSlideProps {
  state: GameState
}

export default function QuestionSlide({ state }: QuestionSlideProps) {
  const { question, variants, questionIndex, totalQuestions } = state

  return (
    <div className="flex flex-col h-full p-12 justify-between">
      <div className="text-center">
        <div className="text-gray-500 text-2xl mb-4">
          Question {questionIndex + 1} / {totalQuestions}
        </div>
        <h1 className="text-5xl font-bold leading-tight text-white">
          {question.text}
        </h1>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {variants.map((v, i) => (
          <div
            key={v.id}
            className="bg-gray-800 border-2 border-gray-600 rounded-2xl px-8 py-6 text-3xl font-medium flex items-center gap-4"
          >
            <span className="text-4xl font-bold text-purple-400">
              {String.fromCharCode(65 + i)}
            </span>
            <span>{v.text}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
