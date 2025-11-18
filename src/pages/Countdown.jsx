import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Share2, RotateCcw } from 'lucide-react'
import CountdownDisplay from '../components/CountdownDisplay'
import SharePopup from '../components/SharePopup'
import Header from '../components/Header'
import useCountdown from '../hooks/useCountdown'
import { loadFromLocalStorage } from '../utils/date'

const Countdown = () => {
  const navigate = useNavigate()
  const [countdownData, setCountdownData] = useState(null)
  const [showSharePopup, setShowSharePopup] = useState(false)

  useEffect(() => {
    const data = loadFromLocalStorage('countdown')
    if (!data) {
      navigate('/create')
      return
    }
    setCountdownData(data)
  }, [navigate])

  const timeRemaining = useCountdown(countdownData?.targetDate)

  if (!countdownData) {
    return null
  }

  const themeGradients = {
    morning: 'from-yellow-200 via-orange-200 to-pink-200',
    sunset: 'from-pink-300 via-red-300 to-orange-300',
    midnight: 'from-indigo-900 via-purple-900 to-pink-900',
  }

  const gradient = themeGradients[countdownData.theme] || themeGradients.morning

  return (
    <div className={`min-h-screen bg-gradient-to-br ${gradient}`}>
      <Header />
      
      <div className="flex flex-col items-center justify-center min-h-screen px-4 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-4xl"
        >
          <CountdownDisplay
            timeRemaining={timeRemaining}
            eventName={countdownData.eventName}
            theme={countdownData.theme}
          />

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
            <button
              onClick={() => setShowSharePopup(true)}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-white/20 backdrop-blur-sm text-white rounded-xl font-medium hover:bg-white/30 transition-all shadow-lg"
            >
              <Share2 size={20} />
              공유하기
            </button>
            
            <button
              onClick={() => navigate('/create')}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-white/20 backdrop-blur-sm text-white rounded-xl font-medium hover:bg-white/30 transition-all shadow-lg"
            >
              <RotateCcw size={20} />
              다시 만들기
            </button>
          </div>
        </motion.div>
      </div>

      <SharePopup
        isOpen={showSharePopup}
        onClose={() => setShowSharePopup(false)}
        countdownData={{ ...countdownData, days: timeRemaining.days }}
      />
    </div>
  )
}

export default Countdown

