import { useEffect, useRef, useCallback } from 'react'

interface UsePollingOptions {
  interval: number
  enabled?: boolean
  pauseWhenHidden?: boolean  // pause on document.hidden
}

export function usePolling(
  fn: () => Promise<void>,
  { interval, enabled = true, pauseWhenHidden = true }: UsePollingOptions
) {
  const savedFn = useRef(fn)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    savedFn.current = fn
  }, [fn])

  const schedule = useCallback(() => {
    timerRef.current = setTimeout(async () => {
      if (!pauseWhenHidden || !document.hidden) {
        await savedFn.current()
      }
      schedule()
    }, interval)
  }, [interval, pauseWhenHidden])

  useEffect(() => {
    if (!enabled) return

    schedule()
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [enabled, schedule])
}
