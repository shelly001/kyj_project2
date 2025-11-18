import { motion, AnimatePresence } from 'framer-motion'
import { X, Copy, Instagram, Twitter } from 'lucide-react'
import { useState } from 'react'

const SharePopup = ({ isOpen, onClose, countdownData }) => {
  const [copied, setCopied] = useState(false)

  const handleCopyUrl = () => {
    const url = window.location.href
    navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleShareInstagram = () => {
    // Instagram 스토리 공유 (추후 Canvas 이미지 생성 기능 추가)
    alert('인스타그램 스토리 공유 기능은 준비 중입니다! 📸')
  }

  const handleShareTwitter = () => {
    const text = `${countdownData?.eventName}까지 D-${countdownData?.days}일!`
    const url = window.location.href
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank')
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl"
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-900">공유하기</h3>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          <div className="space-y-3">
            <button
              onClick={handleCopyUrl}
              className="w-full flex items-center gap-3 p-4 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors"
            >
              <Copy size={20} className="text-gray-700" />
              <span className="font-medium text-gray-900">
                {copied ? '복사되었습니다! ✓' : 'URL 복사하기'}
              </span>
            </button>

            <button
              onClick={handleShareInstagram}
              className="w-full flex items-center gap-3 p-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 rounded-xl transition-all"
            >
              <Instagram size={20} />
              <span className="font-medium">인스타그램 스토리</span>
            </button>

            <button
              onClick={handleShareTwitter}
              className="w-full flex items-center gap-3 p-4 bg-blue-500 text-white hover:bg-blue-600 rounded-xl transition-colors"
            >
              <Twitter size={20} />
              <span className="font-medium">트위터 공유</span>
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default SharePopup

