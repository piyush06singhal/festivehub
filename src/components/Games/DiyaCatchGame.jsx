import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './DiyaCatchGame.css'

const DiyaCatchGame = () => {
  const [gameStarted, setGameStarted] = useState(false)
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(30)
  const [diyas, setDiyas] = useState([])
  const [basketPosition, setBasketPosition] = useState(50)
  const [gameOver, setGameOver] = useState(false)
  const [highScore, setHighScore] = useState(localStorage.getItem('diyaCatchHighScore') || 0)
  const gameAreaRef = useRef(null)

  useEffect(() => {
    if (gameStarted && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else if (timeLeft === 0 && gameStarted) {
      endGame()
    }
  }, [gameStarted, timeLeft])

  useEffect(() => {
    if (gameStarted) {
      const interval = setInterval(() => {
        const newDiya = {
          id: Date.now() + Math.random(),
          x: Math.random() * 90,
          type: Math.random() > 0.8 ? 'golden' : 'normal',
          speed: 2 + Math.random() * 2
        }
        setDiyas(prev => [...prev, newDiya])
      }, 800)

      return () => clearInterval(interval)
    }
  }, [gameStarted])

  useEffect(() => {
    if (gameStarted) {
      const moveInterval = setInterval(() => {
        setDiyas(prev => {
          const updated = prev.map(diya => ({
            ...diya,
            y: (diya.y || 0) + diya.speed
          }))

          // Check for catches with better accuracy
          updated.forEach(diya => {
            if (diya.y >= 82 && diya.y <= 92 && !diya.caught) {
              const diyaX = diya.x
              const basketLeft = basketPosition - 7
              const basketRight = basketPosition + 7

              if (diyaX >= basketLeft && diyaX <= basketRight) {
                diya.caught = true
                const points = diya.type === 'golden' ? 10 : 5
                setScore(s => s + points)
              }
            }
          })

          return updated.filter(diya => diya.y < 100)
        })
      }, 50)

      return () => clearInterval(moveInterval)
    }
  }, [gameStarted, basketPosition])

  const handleMouseMove = (e) => {
    if (gameAreaRef.current && gameStarted) {
      const rect = gameAreaRef.current.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width) * 100
      setBasketPosition(Math.max(8, Math.min(92, x)))
    }
  }

  const handleTouchMove = (e) => {
    if (gameAreaRef.current && gameStarted) {
      e.preventDefault()
      const rect = gameAreaRef.current.getBoundingClientRect()
      const touch = e.touches[0]
      const x = ((touch.clientX - rect.left) / rect.width) * 100
      setBasketPosition(Math.max(8, Math.min(92, x)))
    }
  }

  const startGame = () => {
    setGameStarted(true)
    setScore(0)
    setTimeLeft(30)
    setDiyas([])
    setGameOver(false)
    setBasketPosition(50)
  }

  const endGame = () => {
    setGameStarted(false)
    setGameOver(true)
    if (score > highScore) {
      setHighScore(score)
      localStorage.setItem('diyaCatchHighScore', score)
    }
  }

  return (
    <div className="diya-catch-game">
      <div className="game-header">
        <div className="game-stat">
          <span className="stat-label">Score</span>
          <span className="stat-value">{score}</span>
        </div>
        <div className="game-stat">
          <span className="stat-label">Time</span>
          <span className="stat-value">{timeLeft}s</span>
        </div>
        <div className="game-stat">
          <span className="stat-label">High Score</span>
          <span className="stat-value">{highScore}</span>
        </div>
      </div>

      <div className="game-area-wrapper">
        <div 
          ref={gameAreaRef}
          className="game-area"
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
        >
          {!gameStarted && !gameOver && (
            <div className="game-start-screen">
              <h3>🪔 Diya Catch Game 🪔</h3>
              <p>Catch falling diyas in your basket!</p>
              <ul className="game-rules">
                <li>🪔 Normal Diya = 5 points</li>
                <li>✨ Golden Diya = 10 points</li>
                <li>⏱️ 30 seconds to score high!</li>
              </ul>
              <motion.button
                className="start-btn"
                onClick={startGame}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Start Game
              </motion.button>
            </div>
          )}

          {gameOver && (
            <motion.div
              className="game-over-screen"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <h3>🎉 Game Over! 🎉</h3>
              <p className="final-score">Your Score: {score}</p>
              {score > highScore && <p className="new-record">🏆 New High Score! 🏆</p>}
              <motion.button
                className="restart-btn"
                onClick={startGame}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Play Again
              </motion.button>
            </motion.div>
          )}

        <AnimatePresence>
          {diyas.map(diya => (
            <motion.div
              key={diya.id}
              className={`falling-diya ${diya.type} ${diya.caught ? 'caught' : ''}`}
              style={{
                left: `${diya.x}%`,
                top: `${diya.y || 0}%`
              }}
              initial={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
            >
              {diya.type === 'golden' ? '✨' : '🪔'}
            </motion.div>
          ))}
        </AnimatePresence>

        {gameStarted && (
          <div 
            className="basket"
            style={{ left: `${basketPosition}%` }}
          >
            🧺
          </div>
          )}
        </div>
      </div>

      {gameStarted && (
        <div className="game-instructions">
          <p>Move your mouse/finger to control the basket!</p>
        </div>
      )}
    </div>
  )
}

export default DiyaCatchGame
