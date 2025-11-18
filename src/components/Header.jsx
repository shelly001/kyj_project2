import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 p-4">
      <Link 
        to="/" 
        className="flex items-center gap-2 text-white hover:opacity-80 transition-opacity"
      >
        <Home size={20} />
        <span className="font-score text-lg">COUNTME</span>
      </Link>
    </header>
  )
}

export default Header

