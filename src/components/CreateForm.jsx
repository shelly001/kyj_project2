import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ThemeSelector from './ThemeSelector'
import { saveToLocalStorage } from '../utils/date'

const CreateForm = () => {
  const navigate = useNavigate()
  const [eventName, setEventName] = useState('')
  const [targetDate, setTargetDate] = useState('')
  const [theme, setTheme] = useState('morning')

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!eventName || !targetDate) {
      alert('이벤트 이름과 날짜를 모두 입력해주세요.')
      return
    }

    const countdownData = {
      eventName,
      targetDate,
      theme,
      createdAt: new Date().toISOString()
    }

    saveToLocalStorage('countdown', countdownData)
    navigate('/countdown')
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto space-y-6">
      <div className="space-y-2">
        <label className="block text-white text-sm font-medium">
          이벤트 이름
        </label>
        <input
          type="text"
          value={eventName}
          onChange={(e) => setEventName(e.target.value)}
          placeholder="예: 생일, 디데이, 콘서트..."
          className="w-full px-4 py-3 rounded-xl bg-white/20 backdrop-blur-sm text-white placeholder-white/60 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50"
        />
      </div>

      <div className="space-y-2">
        <label className="block text-white text-sm font-medium">
          날짜 선택
        </label>
        <input
          type="date"
          value={targetDate}
          onChange={(e) => setTargetDate(e.target.value)}
          min={new Date().toISOString().split('T')[0]}
          className="w-full px-4 py-3 rounded-xl bg-white/20 backdrop-blur-sm text-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50"
        />
      </div>

      <div className="space-y-4">
        <label className="block text-white text-sm font-medium text-center">
          테마 선택
        </label>
        <ThemeSelector selectedTheme={theme} onThemeChange={setTheme} />
      </div>

      <button
        type="submit"
        className="w-full py-4 rounded-xl bg-white text-gray-900 font-bold text-lg hover:bg-white/90 transition-all shadow-lg hover:shadow-xl"
      >
        생성하기 ✨
      </button>
    </form>
  )
}

export default CreateForm

