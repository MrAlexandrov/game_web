interface AnsweredWaitingProps {
  correct: boolean | null
}

export default function AnsweredWaiting({ correct }: AnsweredWaitingProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 space-y-4">
      {correct === null ? (
        <>
          <div className="text-6xl">⏳</div>
          <p className="text-xl text-gray-300">Answer submitted!</p>
          <p className="text-gray-500">Waiting for next question...</p>
        </>
      ) : correct ? (
        <>
          <div className="text-6xl">✅</div>
          <p className="text-xl text-green-400 font-bold">Correct!</p>
          <p className="text-gray-500">Waiting for next question...</p>
        </>
      ) : (
        <>
          <div className="text-6xl">❌</div>
          <p className="text-xl text-red-400 font-bold">Wrong answer</p>
          <p className="text-gray-500">Waiting for next question...</p>
        </>
      )}
    </div>
  )
}
