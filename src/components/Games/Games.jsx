import { useState } from 'react'
import { motion } from 'framer-motion'
import DiyaCatchGame from './DiyaCatchGame'
import AdvancedFirecrackerShow from './AdvancedFirecrackerShow'
import './Games.css'

const Games = () => {
  const [activeGame, setActiveGame] = useState('diyacatch')

  return (
    <div className="games-container">
      <motion.h2
        className="section-title"
        initial={{ y: -50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
      >
        Interactive Diwali Games
      </motion.h2>

      <motion.p
        className="games-subtitle"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        Test your skills with our exciting Diwali-themed games!
      </motion.p>

      <div className="game-tabs">
        <motion.button
          className={`game-tab ${activeGame === 'diyacatch' ? 'active' : ''}`}
          onClick={() => setActiveGame('diyacatch')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="tab-icon">🪔</span>
          <span className="tab-text">Diya Catch</span>
        </motion.button>
        <motion.button
          className={`game-tab ${activeGame === 'firecracker' ? 'active' : ''}`}
          onClick={() => setActiveGame('firecracker')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="tab-icon">🎆</span>
          <span className="tab-text">Firecracker Show</span>
        </motion.button>
      </div>

      <div className="game-content">
        {activeGame === 'diyacatch' && <DiyaCatchGame />}
        {activeGame === 'firecracker' && <AdvancedFirecrackerShow />}
      </div>
    </div>
  )
}

export default Games
