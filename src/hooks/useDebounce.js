import { useEffect, useState } from 'react'

// Returns `value` only after it has stopped changing for `delay` ms
export function useDebounce(value, delay = 500) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer) // if the user keeps typing, the timer is cancelled
  }, [value, delay])

  return debounced
}
