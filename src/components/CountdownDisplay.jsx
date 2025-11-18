import { motion, AnimatePresence } from 'framer-motion'

const CountdownDisplay = ({ timeRemaining, eventName, theme }) => {
  const themeColors = {
    morning: {
      gradient: 'from-yellow-200 via-orange-200 to-pink-200',
      text: 'text-orange-900'
    },
    sunset: {
      gradient: 'from-pink-300 via-red-300 to-orange-300',
      text: 'text-red-900'
    },
    midnight: {
      gradient: 'from-indigo-900 via-purple-900 to-pink-900',
      text: 'text-white'
    }
  }

  const currentTheme = themeColors[theme] || themeColors.morning

  if (timeRemaining.isExpired) {
    return (
      <div className="text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-6xl md:text-8xl font-bold text-white mb-4"
        >
          D-DAY
        </motion.div>
        <p className="text-2xl text-white/80">축하합니다! 🎉</p>
      </div>
    )
  }

  return (
    <div className="text-center space-y-8">
      <motion.h2
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-2xl md:text-3xl font-score text-white mb-8"
      >
        {eventName}
      </motion.h2>

      <div className="space-y-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={timeRemaining.days}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="text-8xl md:text-9xl font-bold text-white"
            style={{ fontVariantNumeric: 'tabular-nums' }}
          >
            {timeRemaining.days}
          </motion.div>
        </AnimatePresence>
        <p className="text-3xl md:text-4xl font-score text-white/80">DAYS</p>
      </div>

      <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
        <div className="text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={timeRemaining.hours}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              className="text-4xl md:text-5xl font-bold text-white"
            >
              {String(timeRemaining.hours).padStart(2, '0')}
            </motion.div>
          </AnimatePresence>
          <p className="text-sm text-white/70 mt-2">Hours</p>
        </div>
        <div className="text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={timeRemaining.minutes}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              className="text-4xl md:text-5xl font-bold text-white"
            >
              {String(timeRemaining.minutes).padStart(2, '0')}
            </motion.div>
          </AnimatePresence>
          <p className="text-sm text-white/70 mt-2">Minutes</p>
        </div>
        <div className="text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={timeRemaining.seconds}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              className="text-4xl md:text-5xl font-bold text-white"
            >
              {String(timeRemaining.seconds).padStart(2, '0')}
            </motion.div>
          </AnimatePresence>
          <p className="text-sm text-white/70 mt-2">Seconds</p>
        </div>
      </div>
    </div>
  )
}

export default CountdownDisplay

