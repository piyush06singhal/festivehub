import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import Fireworks from './Fireworks'
import ParticleBackground from './ParticleBackground'
import './Home.css'

const Home = () => {
  const [text, setText] = useState('')
  const fullText = "The magic of Diwali is in its light, the warmth of family, and the sweetness of togetherness. Wishing you a Diwali full of love, laughter, and unforgettable moments."

  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setText(fullText.slice(0, index + 1))
        index++
      } else {
        clearInterval(timer)
      }
    }, 30)

    return () => clearInterval(timer)
  }, [])

  const scrollToTraditions = () => {
    document.getElementById('traditions')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="home-container">
      <ParticleBackground />
      <Fireworks />
      
      <div className="home-content">
        <motion.div
          className="hero-section"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.h1
            className="hero-title gradient-text"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Happy Diwali
            <motion.span
              className="diya-icon"
              animate={{
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              🪔
            </motion.span>
          </motion.h1>

          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            {text}
            <span className="cursor">|</span>
          </motion.p>

          <motion.button
            className="cta-button"
            onClick={scrollToTraditions}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            whileHover={{ scale: 1.05, boxShadow: "0 10px 40px rgba(255, 140, 66, 0.4)" }}
            whileTap={{ scale: 0.95 }}
          >
            Explore Traditions
          </motion.button>
        </motion.div>

        <motion.div
          className="scroll-indicator"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <div className="scroll-arrow">↓</div>
        </motion.div>
      </div>
    </div>
  )
}

export default Home
