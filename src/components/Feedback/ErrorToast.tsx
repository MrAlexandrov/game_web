import { useUiStore } from '@/store/uiStore'

export default function ErrorToast() {
  const { error, connectionError, clearError } = useUiStore()
  const message = connectionError ? 'Connection lost — retrying...' : error

  if (!message) return null

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
      <div className="bg-red-800 border border-red-600 text-white px-5 py-3 rounded-xl shadow-xl flex items-center gap-3">
        <span>{message}</span>
        {!connectionError && (
          <button
            onClick={clearError}
            className="text-red-300 hover:text-white transition ml-2"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  )
}
