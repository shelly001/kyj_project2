const themes = [
  { id: 'morning', name: '모닝', emoji: '🌅', color: '#FFD580' },
  { id: 'sunset', name: '선셋', emoji: '🌆', color: '#FF758C' },
  { id: 'midnight', name: '미드나잇', emoji: '🌌', color: '#2E2E48' },
]

const ThemeSelector = ({ selectedTheme, onThemeChange }) => {
  return (
    <div className="flex gap-4 justify-center">
      {themes.map((theme) => (
        <button
          key={theme.id}
          onClick={() => onThemeChange(theme.id)}
          className={`
            flex flex-col items-center gap-2 p-4 rounded-2xl transition-all
            ${selectedTheme === theme.id 
              ? 'bg-white/20 scale-110 shadow-lg' 
              : 'bg-white/10 hover:bg-white/15'
            }
          `}
        >
          <span className="text-3xl">{theme.emoji}</span>
          <span className="text-white text-sm font-medium">{theme.name}</span>
        </button>
      ))}
    </div>
  )
}

export default ThemeSelector

