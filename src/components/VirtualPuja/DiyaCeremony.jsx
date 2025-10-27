import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '../../store/useStore'
import './DiyaCeremony.css'

const DiyaCeremony = () => {
  const { soundEnabled } = useStore()
  const [litDiyas, setLitDiyas] = useState([])
  const [blessings, setBlessings] = useState([])
  const [totalLit, setTotalLit] = useState(0)
  const [showCelebration, setShowCelebration] = useState(false)
  const [selectedPattern, setSelectedPattern] = useState('circle')
  const [autoLight, setAutoLight] = useState(false)

  const patterns = {
    circle: { name: 'Circle of Light', positions: generateCirclePattern(20) },
    mandala: { name: 'Mandala Pattern', positions: generateMandalaPattern() },
    lotus: { name: 'Lotus Bloom', positions: generateLotusPattern() },
    star: { name: 'Star Formation', positions: generateStarPattern() },
    spiral: { name: 'Spiral Galaxy', positions: generateSpiralPattern() }
  }

  function generateCirclePattern(count) {
    const positions = []
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2
      const radius = 35
      positions.push({
        x: 50 + Math.cos(angle) * radius,
        y: 50 + Math.sin(angle) * radius,
        id: i
      })
    }
    return positions
  }

  function generateMandalaPattern() {
    const positions = []
    let id = 0
    // Center
    positions.push({ x: 50, y: 50, id: id++ })
    // Inner ring
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2
      positions.push({
        x: 50 + Math.cos(angle) * 15,
        y: 50 + Math.sin(angle) * 15,
        id: id++
      })
    }
    // Middle ring
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2
      positions.push({
        x: 50 + Math.cos(angle) * 28,
        y: 50 + Math.sin(angle) * 28,
        id: id++
      })
    }
    // Outer ring
    for (let i = 0; i < 16; i++) {
      const angle = (i / 16) * Math.PI * 2
      positions.push({
        x: 50 + Math.cos(angle) * 40,
        y: 50 + Math.sin(angle) * 40,
        id: id++
      })
    }
    return positions
  }

  function generateLotusPattern() {
    const positions = []
    let id = 0
    // Center
    positions.push({ x: 50, y: 50, id: id++ })
    // Petals
    for (let layer = 0; layer < 4; layer++) {
      const petalCount = 6 + layer * 3
      const radius = 12 + layer * 10
      for (let i = 0; i < petalCount; i++) {
        const angle = (i / petalCount) * Math.PI * 2 + (layer * 0.2)
        positions.push({
          x: 50 + Math.cos(angle) * radius,
          y: 50 + Math.sin(angle) * radius,
          id: id++
        })
      }
    }
    return positions
  }

  function generateStarPattern() {
    const positions = []
    let id = 0
    const points = 5
    const outerRadius = 40
    const innerRadius = 18
    
    // Center
    positions.push({ x: 50, y: 50, id: id++ })
    
    // Star points
    for (let i = 0; i < points * 2; i++) {
      const angle = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2
      const radius = i % 2 === 0 ? outerRadius : innerRadius
      positions.push({
        x: 50 + Math.cos(angle) * radius,
        y: 50 + Math.sin(angle) * radius,
        id: id++
      })
    }
    
    // Fill in between
    for (let i = 0; i < points; i++) {
      const angle = (i / points) * Math.PI * 2 - Math.PI / 2
      const radius = 28
      positions.push({
        x: 50 + Math.cos(angle) * radius,
        y: 50 + Math.sin(angle) * radius,
        id: id++
      })
    }
    
    return positions
  }

  function generateSpiralPattern() {
    const positions = []
    const totalDiyas = 35
    for (let i = 0; i < totalDiyas; i++) {
      const angle = (i / totalDiyas) * Math.PI * 6
      const radius = (i / totalDiyas) * 42
      positions.push({
        x: 50 + Math.cos(angle) * radius,
        y: 50 + Math.sin(angle) * radius,
        id: i
      })
    }
    return positions
  }

  const blessingMessages = [
    "May your life be filled with light! ✨",
    "Prosperity and happiness await you! 💰",
    "Blessings of joy and success! 🌟",
    "May all your wishes come true! 🙏",
    "Light conquers darkness! 🪔",
    "Peace and harmony be with you! 🕉️"
  ]

  const lightDiya = (id) => {
    if (!litDiyas.includes(id)) {
      setLitDiyas([...litDiyas, id])
      setTotalLit(totalLit + 1)
      
      // Play sound
      if (soundEnabled) {
        try {
          const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3')
          audio.volume = 0.3
          audio.play().catch(e => console.log('Audio playback failed:', e))
        } catch (error) {
          console.log('Audio creation failed:', error)
        }
      }
      
      // Show blessing
      if ((totalLit + 1) % 5 === 0) {
        const blessing = {
          id: Date.now(),
          message: blessingMessages[Math.floor(Math.random() * blessingMessages.length)]
        }
        setBlessings([...blessings, blessing])
        setTimeout(() => {
          setBlessings(prev => prev.filter(b => b.id !== blessing.id))
        }, 3000)
      }
      
      // Check if all lit
      if (totalLit + 1 === patterns[selectedPattern].positions.length) {
        setTimeout(() => setShowCelebration(true), 500)
      }
    }
  }

  const resetCeremony = () => {
    setLitDiyas([])
    setTotalLit(0)
    setBlessings([])
    setShowCelebration(false)
    setAutoLight(false)
  }

  const changePattern = (pattern) => {
    setSelectedPattern(pattern)
    resetCeremony()
  }

  useEffect(() => {
    if (autoLight && litDiyas.length < patterns[selectedPattern].positions.length) {
      const timer = setTimeout(() => {
        const nextId = patterns[selectedPattern].positions.find(p => !litDiyas.includes(p.id))?.id
        if (nextId !== undefined) {
          lightDiya(nextId)
        }
      }, 200)
      return () => clearTimeout(timer)
    }
  }, [autoLight, litDiyas, selectedPattern])

  return (
    <div className="diya-ceremony-container">
      <motion.h2
        className="section-title"
        initial={{ y: -50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
      >
        Diya Lighting Ceremony
      </motion.h2>

      <motion.p
        className="ceremony-subtitle"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        Click on diyas to light them and create beautiful patterns of light
      </motion.p>

      <div className="ceremony-content">
        <div className="ceremony-controls">
          <div className="pattern-selector">
            <h3>Choose Pattern</h3>
            {Object.keys(patterns).map(key => (
              <motion.button
                key={key}
                className={`pattern-btn ${selectedPattern === key ? 'active' : ''}`}
                onClick={() => changePattern(key)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {patterns[key].name}
              </motion.button>
            ))}
          </div>

          <div className="ceremony-stats">
            <div className="stat-box">
              <span className="stat-label">Diyas Lit</span>
              <span className="stat-value">{totalLit}/{patterns[selectedPattern].positions.length}</span>
            </div>
            <div className="progress-bar">
              <motion.div 
                className="progress-fill"
                initial={{ width: 0 }}
                animate={{ width: `${(totalLit / patterns[selectedPattern].positions.length) * 100}%` }}
              />
            </div>
          </div>

          <div className="action-buttons">
            <motion.button
              className="auto-light-btn"
              onClick={() => setAutoLight(!autoLight)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {autoLight ? '⏸️ Pause Auto' : '▶️ Auto Light'}
            </motion.button>
            <motion.button
              className="reset-btn"
              onClick={resetCeremony}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🔄 Reset
            </motion.button>
          </div>
        </div>

        <div className="diya-canvas">
          {patterns[selectedPattern].positions.map(pos => {
            const isLit = litDiyas.includes(pos.id)
            return (
              <motion.div
                key={pos.id}
                className={`diya ${isLit ? 'lit' : ''}`}
                style={{
                  left: `${pos.x}%`,
                  top: `${pos.y}%`
                }}
                onClick={() => lightDiya(pos.id)}
                whileHover={{ scale: isLit ? 1 : 1.2 }}
                whileTap={{ scale: 0.9 }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: pos.id * 0.02 }}
              >
                <div className="diya-base">🪔</div>
                {isLit && (
                  <motion.div
                    className="flame"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                  >
                    🔥
                  </motion.div>
                )}
              </motion.div>
            )
          })}

          <AnimatePresence>
            {blessings.map(blessing => (
              <motion.div
                key={blessing.id}
                className="blessing-popup"
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ opacity: 1, y: -50, scale: 1 }}
                exit={{ opacity: 0, y: -100 }}
                transition={{ duration: 0.5 }}
              >
                {blessing.message}
              </motion.div>
            ))}
          </AnimatePresence>

          <AnimatePresence>
            {showCelebration && (
              <motion.div
                className="celebration-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <motion.div
                  className="celebration-content"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', duration: 0.8 }}
                >
                  <h2>🎉 Ceremony Complete! 🎉</h2>
                  <p>You have lit all {patterns[selectedPattern].positions.length} diyas!</p>
                  <p className="blessing-text">May the divine light bring you prosperity, happiness, and success!</p>
                  <div className="celebration-emojis">
                    <span>🪔</span>
                    <span>✨</span>
                    <span>🙏</span>
                    <span>✨</span>
                    <span>🪔</span>
                  </div>
                  <motion.button
                    className="continue-btn"
                    onClick={() => setShowCelebration(false)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Continue
                  </motion.button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

export default DiyaCeremony
