type VariantState = 'idle' | 'selected' | 'correct' | 'wrong'

interface VariantButtonProps {
  text: string
  state?: VariantState
  disabled?: boolean
  large?: boolean
  onClick?: () => void
}

const stateClasses: Record<VariantState, string> = {
  idle: 'bg-gray-700 hover:bg-gray-600 border-gray-600',
  selected: 'bg-purple-700 border-purple-500',
  correct: 'bg-green-700 border-green-500',
  wrong: 'bg-red-700 border-red-500',
}

export default function VariantButton({
  text,
  state = 'idle',
  disabled = false,
  large = false,
  onClick,
}: VariantButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        w-full text-left px-5 py-4 rounded-xl border-2 font-medium transition-all
        ${large ? 'text-2xl py-6' : 'text-base'}
        ${stateClasses[state]}
        ${disabled ? 'cursor-default opacity-90' : 'cursor-pointer'}
      `}
    >
      {text}
    </button>
  )
}
