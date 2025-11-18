import { useState, useEffect } from 'react'
import { calculateTimeRemaining } from '../utils/date'

const useCountdown = (targetDate) => {
  const [timeRemaining, setTimeRemaining] = useState(() => 
    calculateTimeRemaining(targetDate)
  )

  useEffect(() => {
    if (!targetDate) return

    const timer = setInterval(() => {
      const remaining = calculateTimeRemaining(targetDate)
      setTimeRemaining(remaining)
    }, 1000)

    return () => clearInterval(timer)
  }, [targetDate])

  return timeRemaining
}

export default useCountdown

