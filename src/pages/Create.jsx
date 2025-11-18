import { motion } from 'framer-motion'
import CreateForm from '../components/CreateForm'
import Header from '../components/Header'

const Create = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400">
      <Header />
      
      <div className="flex flex-col items-center justify-center min-h-screen px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-2xl"
        >
          <h1 className="text-4xl md:text-5xl font-score font-bold text-white text-center mb-4">
            카운트다운 만들기
          </h1>
          <p className="text-center text-white/80 mb-8">
            기다림도 행복이야 💫
          </p>
          
          <CreateForm />
        </motion.div>
      </div>
    </div>
  )
}

export default Create

