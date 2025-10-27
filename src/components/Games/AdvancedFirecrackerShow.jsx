import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '../../store/useStore'
import './AdvancedFirecrackerShow.css'

const AdvancedFirecrackerShow = () => {
  const { soundEnabled } = useStore()
  const [balance, setBalance] = useState(1000)
  const [inventory, setInventory] = useState({})
  const [selectedCracker, setSelectedCracker] = useState(null)
  const [effects, setEffects] = useState([])
  const [particles, setParticles] = useState([])
  const [score, setScore] = useState(0)
  const [combo, setCombo] = useState(0)
  const [showCombo, setShowCombo] = useState(false)
  const canvasRef = useRef(null)
  const effectIdRef = useRef(0)
  const comboTimerRef = useRef(null)

  const crackers = [
    { id: 'rocket', name: 'Sky Rocket', emoji: '🚀', price: 50, points: 10, color: '#FF6B9D' },
    { id: 'fountain', name: 'Golden Fountain', emoji: '⛲', price: 40, points: 8, color: '#FFD700' },
    { id: 'spinner', name: 'Ground Spinner', emoji: '🌀', price: 30, points: 6, color: '#00CED1' },
    { id: 'bomb', name: 'Thunder Bomb', emoji: '💥', price: 60, points: 12, color: '#FF4500' },
    { id: 'sparkler', name: 'Magic Sparkler', emoji: '✨', price: 20, points: 4, color: '#FFA500' },
    { id: 'chakkar', name: 'Spinning Chakkar', emoji: '🎡', price: 35, points: 7, color: '#8B5CF6' }
  ]

  const buyCracker = (cracker) => {
    if (balance >= cracker.price) {
      setBalance(balance - cracker.price)
      setInventory(prev => ({
        ...prev,
        [cracker.id]: (prev[cracker.id] || 0) + 1
      }))
      playSound('click')
    }
  }

  const addScore = (points) => {
    const comboMultiplier = 1 + (combo * 0.2)
    const totalPoints = Math.floor(points * comboMultiplier)
    setScore(score + totalPoints)
    setCombo(combo + 1)
    setShowCombo(true)
    
    clearTimeout(comboTimerRef.current)
    comboTimerRef.current = setTimeout(() => {
      setCombo(0)
      setShowCombo(false)
    }, 2000)
  }

  const createEffect = (x, y, type, color) => {
    const id = effectIdRef.current++
    
    switch(type) {
      case 'rocket':
        createRocketEffect(x, y, color, id)
        break
      case 'fountain':
        createFountainEffect(x, y, color, id)
        break
      case 'spinner':
        createSpinnerEffect(x, y, color, id)
        break
      case 'bomb':
        createBombEffect(x, y, color, id)
        break
      case 'sparkler':
        createSparklerEffect(x, y, color, id)
        break
      case 'chakkar':
        createChakkarEffect(x, y, color, id)
        break
    }
  }

  const createRocketEffect = (x, y, color, id) => {
    playSound('rocket')
    
    // Trail going up
    const trail = { id: `trail-${id}`, type: 'rocket-trail', x, y, targetY: 10, color }
    setEffects(prev => [...prev, trail])
    
    setTimeout(() => {
      // Explosion at top
      const explosion = { id: `explosion-${id}`, type: 'rocket-explosion', x, y: 10, color }
      setEffects(prev => [...prev, explosion])
      createParticleBurst(x, 10, color, 40, 'explosion')
      playSound('explosion')
      setEffects(prev => prev.filter(e => e.id !== trail.id))
      
      setTimeout(() => {
        setEffects(prev => prev.filter(e => e.id !== explosion.id))
      }, 2000)
    }, 1000)
  }

  const createFountainEffect = (x, y, color, id) => {
    playSound('fountain')
    const fountain = { id: `fountain-${id}`, type: 'fountain', x, y, color }
    setEffects(prev => [...prev, fountain])
    
    const interval = setInterval(() => {
      createParticleBurst(x, y, color, 8, 'fountain')
    }, 100)
    
    setTimeout(() => {
      clearInterval(interval)
      setEffects(prev => prev.filter(e => e.id !== fountain.id))
    }, 3000)
  }

  const createSpinnerEffect = (x, y, color, id) => {
    playSound('spinner')
    const startTime = Date.now()
    const duration = 2500
    
    // Add visual spinner icon
    const spinner = { id: `spinner-${id}`, type: 'spinner', x, y, color, startTime }
    setEffects(prev => [...prev, spinner])
    
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime
      if (elapsed >= duration) {
        clearInterval(interval)
        setEffects(prev => prev.filter(e => e.id !== spinner.id))
        return
      }
      
      const angle = (elapsed / 50) * Math.PI
      const radius = 8
      const particleX = x + Math.cos(angle) * radius
      const particleY = y + Math.sin(angle) * radius
      createParticleBurst(particleX, particleY, color, 3, 'spinner')
    }, 50)
  }

  const createBombEffect = (x, y, color, id) => {
    playSound('bomb')
    
    // Flash
    const flash = { id: `flash-${id}`, type: 'flash', x, y, color }
    setEffects(prev => [...prev, flash])
    
    // Shockwave
    const shockwave = { id: `shockwave-${id}`, type: 'shockwave', x, y, color }
    setEffects(prev => [...prev, shockwave])
    
    // BOOM text
    const boom = { id: `boom-${id}`, type: 'boom-text', x, y }
    setEffects(prev => [...prev, boom])
    
    // Massive particles
    createParticleBurst(x, y, color, 60, 'explosion')
    
    setTimeout(() => {
      setEffects(prev => prev.filter(e => 
        e.id !== flash.id && e.id !== shockwave.id && e.id !== boom.id
      ))
    }, 1500)
  }

  const createSparklerEffect = (x, y, color, id) => {
    playSound('sparkler')
    const sparkler = { id: `sparkler-${id}`, type: 'sparkler', x, y, color }
    setEffects(prev => [...prev, sparkler])
    
    const interval = setInterval(() => {
      createParticleBurst(x, y, color, 5, 'sparkler')
    }, 80)
    
    setTimeout(() => {
      clearInterval(interval)
      setEffects(prev => prev.filter(e => e.id !== sparkler.id))
    }, 2000)
  }

  const createChakkarEffect = (x, y, color, id) => {
    playSound('spinner')
    playSound('whoosh')
    const startTime = Date.now()
    const duration = 3000
    
    // Add visual chakkar icon that moves
    const chakkar = { id: `chakkar-${id}`, type: 'chakkar', x, y, color, startTime, duration }
    setEffects(prev => [...prev, chakkar])
    
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime
      if (elapsed >= duration) {
        clearInterval(interval)
        setEffects(prev => prev.filter(e => e.id !== chakkar.id))
        return
      }
      
      const progress = elapsed / duration
      const angle = progress * Math.PI * 10
      const radius = 15 * progress
      const newX = x + Math.cos(angle) * radius
      const newY = y + Math.sin(angle) * radius
      
      // Update chakkar position
      setEffects(prev => prev.map(e => 
        e.id === chakkar.id ? { ...e, x: newX, y: newY } : e
      ))
      
      createParticleBurst(newX, newY, color, 4, 'chakkar')
    }, 50)
  }

  const createParticleBurst = (x, y, color, count, type = 'normal') => {
    const newParticles = []
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5
      const speed = type === 'explosion' ? 4 + Math.random() * 5 : 
                    type === 'fountain' ? 3 + Math.random() * 2 :
                    type === 'sparkler' ? 1 + Math.random() * 1.5 :
                    2 + Math.random() * 3
      
      newParticles.push({
        id: `particle-${Date.now()}-${i}-${Math.random()}`,
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: type === 'fountain' ? -Math.abs(Math.sin(angle) * speed) : Math.sin(angle) * speed,
        color,
        life: 100,
        size: type === 'explosion' ? 5 + Math.random() * 5 : 3 + Math.random() * 3
      })
    }
    setParticles(prev => [...prev, ...newParticles])
  }

  const playSound = (type) => {
    if (!soundEnabled) return
    
    // Multiple realistic sounds for variety
    const sounds = {
      rocket: [
        'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3',
        'https://assets.mixkit.co/active_storage/sfx/2018/2018-preview.mp3'
      ],
      explosion: [
        'https://assets.mixkit.co/active_storage/sfx/2803/2803-preview.mp3',
        'https://assets.mixkit.co/active_storage/sfx/1671/1671-preview.mp3',
        'https://assets.mixkit.co/active_storage/sfx/2809/2809-preview.mp3'
      ],
      fountain: [
        'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3',
        'https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3'
      ],
      spinner: [
        'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3',
        'https://assets.mixkit.co/active_storage/sfx/2018/2018-preview.mp3'
      ],
      bomb: [
        'https://assets.mixkit.co/active_storage/sfx/1671/1671-preview.mp3',
        'https://assets.mixkit.co/active_storage/sfx/2803/2803-preview.mp3'
      ],
      sparkler: [
        'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3',
        'https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3'
      ],
      whoosh: 'https://assets.mixkit.co/active_storage/sfx/2018/2018-preview.mp3',
      click: 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3'
    }
    
    try {
      let soundUrl
      if (Array.isArray(sounds[type])) {
        // Pick random sound from array for variety
        soundUrl = sounds[type][Math.floor(Math.random() * sounds[type].length)]
      } else {
        soundUrl = sounds[type]
      }
      
      if (soundUrl) {
        const audio = new Audio(soundUrl)
        audio.volume = 0.4
        audio.play().catch(e => console.log('Audio playback failed:', e))
      }
    } catch (error) {
      console.log('Audio creation failed:', error)
    }
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setParticles(prev => 
        prev
          .map(p => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            vy: p.vy + 0.2,
            life: p.life - 2
          }))
          .filter(p => p.life > 0 && p.y < 100)
      )
    }, 30)
    
    return () => clearInterval(interval)
  }, [])

  const handleCanvasClick = (e) => {
    if (!selectedCracker || !inventory[selectedCracker.id]) return
    
    const rect = canvasRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    
    setInventory(prev => ({
      ...prev,
      [selectedCracker.id]: prev[selectedCracker.id] - 1
    }))
    
    createEffect(x, y, selectedCracker.id, selectedCracker.color)
    addScore(selectedCracker.points)
  }

  return (
    <div className="advanced-firecracker-show">
      <div className="show-header-bar">
        <div className="stat-card-inline">
          <span className="stat-icon">💰</span>
          <div>
            <span className="stat-label-small">Balance</span>
            <span className="stat-value-small">₹{balance}</span>
          </div>
        </div>
        <div className="stat-card-inline">
          <span className="stat-icon">⭐</span>
          <div>
            <span className="stat-label-small">Score</span>
            <span className="stat-value-small">{score}</span>
          </div>
        </div>
        {showCombo && combo > 1 && (
          <motion.div
            className="combo-display"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
          >
            🔥 {combo}x COMBO!
          </motion.div>
        )}
      </div>

      <div 
        ref={canvasRef}
        className="advanced-canvas"
        onClick={handleCanvasClick}
      >
        {/* Stars */}
        {Array.from({ length: 150 }).map((_, i) => (
          <div
            key={i}
            className="star"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`
            }}
          />
        ))}

        {/* Particles */}
        <AnimatePresence>
          {particles.map(particle => (
            <motion.div
              key={particle.id}
              className="particle"
              style={{
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                backgroundColor: particle.color,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                opacity: particle.life / 100,
                boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`
              }}
              initial={{ scale: 1 }}
              exit={{ scale: 0 }}
            />
          ))}
        </AnimatePresence>

        {/* Effects */}
        <AnimatePresence>
          {effects.map(effect => {
            if (effect.type === 'rocket-trail') {
              return (
                <motion.div
                  key={effect.id}
                  className="rocket-trail"
                  style={{ left: `${effect.x}%`, bottom: '0%', backgroundColor: effect.color }}
                  initial={{ height: 0 }}
                  animate={{ height: '90%' }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1 }}
                />
              )
            }
            
            if (effect.type === 'rocket-explosion') {
              return (
                <motion.div
                  key={effect.id}
                  className="rocket-explosion"
                  style={{ left: `${effect.x}%`, top: `${effect.y}%` }}
                  initial={{ scale: 0, opacity: 1 }}
                  animate={{ scale: 4, opacity: 0 }}
                  transition={{ duration: 2 }}
                />
              )
            }
            
            if (effect.type === 'flash') {
              return (
                <motion.div
                  key={effect.id}
                  className="flash-effect"
                  style={{ left: `${effect.x}%`, top: `${effect.y}%`, backgroundColor: effect.color }}
                  initial={{ scale: 0, opacity: 1 }}
                  animate={{ scale: 6, opacity: 0 }}
                  transition={{ duration: 0.5 }}
                />
              )
            }
            
            if (effect.type === 'shockwave') {
              return (
                <motion.div
                  key={effect.id}
                  className="shockwave"
                  style={{ left: `${effect.x}%`, top: `${effect.y}%`, borderColor: effect.color }}
                  initial={{ scale: 0, opacity: 1 }}
                  animate={{ scale: 5, opacity: 0 }}
                  transition={{ duration: 1.5 }}
                />
              )
            }
            
            if (effect.type === 'boom-text') {
              return (
                <motion.div
                  key={effect.id}
                  className="boom-text"
                  style={{ left: `${effect.x}%`, top: `${effect.y}%` }}
                  initial={{ scale: 0, opacity: 1, rotate: -20 }}
                  animate={{ scale: 2.5, opacity: 0, rotate: 20 }}
                  transition={{ duration: 1.5 }}
                >
                  BOOM!
                </motion.div>
              )
            }
            
            if (effect.type === 'fountain') {
              return (
                <motion.div
                  key={effect.id}
                  className="fountain-base"
                  style={{ left: `${effect.x}%`, top: `${effect.y}%`, color: effect.color }}
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                >
                  ⛲
                </motion.div>
              )
            }
            
            if (effect.type === 'sparkler') {
              return (
                <motion.div
                  key={effect.id}
                  className="sparkler-icon"
                  style={{ left: `${effect.x}%`, top: `${effect.y}%`, color: effect.color }}
                  animate={{ scale: [1, 1.3, 1], rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 0.3, repeat: Infinity }}
                >
                  ✨
                </motion.div>
              )
            }
            
            if (effect.type === 'spinner') {
              return (
                <motion.div
                  key={effect.id}
                  className="spinner-icon"
                  style={{ left: `${effect.x}%`, top: `${effect.y}%`, color: effect.color }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.5, repeat: Infinity, ease: 'linear' }}
                >
                  🌀
                </motion.div>
              )
            }
            
            if (effect.type === 'chakkar') {
              return (
                <motion.div
                  key={effect.id}
                  className="chakkar-icon"
                  style={{ left: `${effect.x}%`, top: `${effect.y}%`, color: effect.color }}
                  animate={{ rotate: 360, scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.3, repeat: Infinity, ease: 'linear' }}
                >
                  🎡
                </motion.div>
              )
            }
            
            return null
          })}
        </AnimatePresence>
      </div>

      <div className="shop-section">
        <h3 className="shop-title-inline">🎆 Select Your Firecracker 🎆</h3>
        <div className="shop-grid-inline">
          {crackers.map(cracker => {
            const owned = inventory[cracker.id] || 0
            const isSelected = selectedCracker?.id === cracker.id
            
            return (
              <motion.div
                key={cracker.id}
                className={`shop-card-inline ${isSelected ? 'selected' : ''}`}
                style={{ borderColor: cracker.color }}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="card-icon-inline" style={{ color: cracker.color }}>
                  {cracker.emoji}
                </div>
                <div className="card-info-inline">
                  <h4>{cracker.name}</h4>
                  <div className="card-meta">
                    <span className="price">₹{cracker.price}</span>
                    <span className="points">+{cracker.points} pts</span>
                    <span className="owned">×{owned}</span>
                  </div>
                </div>
                <div className="card-actions-inline">
                  <motion.button
                    className="buy-btn-inline"
                    onClick={() => buyCracker(cracker)}
                    disabled={balance < cracker.price}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    Buy
                  </motion.button>
                  {owned > 0 && (
                    <motion.button
                      className="select-btn-inline"
                      onClick={() => {
                        setSelectedCracker(cracker)
                        playSound('click')
                      }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      {isSelected ? '✓' : 'Use'}
                    </motion.button>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default AdvancedFirecrackerShow
