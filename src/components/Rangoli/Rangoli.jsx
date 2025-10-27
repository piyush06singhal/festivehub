import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import RangoliGenerator from './RangoliGenerator'
import html2canvas from 'html2canvas'
import './Rangoli.css'

const Rangoli = () => {
  const [colorPalette, setColorPalette] = useState('traditional')
  const [complexity, setComplexity] = useState('medium')
  const [style, setStyle] = useState('mixed')
  const [seed, setSeed] = useState(0)
  const canvasRef = useRef(null)

  const generateRangoli = () => {
    setSeed(Math.random() * 10000)
  }

  const handleClear = () => {
    setColorPalette('traditional')
    setComplexity('medium')
    setStyle('mixed')
    setSeed(0)
  }

  const handleDownload = async () => {
    if (canvasRef.current) {
      try {
        const canvas = await html2canvas(canvasRef.current, {
          backgroundColor: '#0F0F0F',
          scale: 2
        })
        const link = document.createElement('a')
        link.download = 'rangoli-design.png'
        link.href = canvas.toDataURL()
        link.click()
      } catch (error) {
        console.error('Download failed:', error)
      }
    }
  }

  return (
    <div className="rangoli-container">
      <motion.h2
        className="section-title"
        initial={{ y: -50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
      >
        AI Rangoli Generator
      </motion.h2>

      <div className="rangoli-content">
        <div className="rangoli-3d" ref={canvasRef}>
          <Canvas camera={{ position: [0, 5, 8], fov: 50 }}>
            <ambientLight intensity={0.6} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            <pointLight position={[-10, -10, -10]} intensity={0.5} />
            <RangoliGenerator 
              colorPalette={colorPalette}
              complexity={complexity}
              style={style}
              seed={seed}
            />
            <OrbitControls 
              enableZoom={true}
              minDistance={5}
              maxDistance={15}
              autoRotate={false}
            />
          </Canvas>

        </div>

        <div className="rangoli-controls">
          <h3 className="controls-title">Customize Your Rangoli</h3>
          
          <div className="control-group">
            <label>
              <span className="label-icon">🎨</span>
              Color Palette
            </label>
            <select 
              value={colorPalette} 
              onChange={(e) => setColorPalette(e.target.value)}
              className="control-select"
            >
              <option value="traditional">Traditional</option>
              <option value="festive">Festive Brights</option>
              <option value="pastel">Pastel Dreams</option>
              <option value="royal">Royal Purple</option>
              <option value="ocean">Ocean Blue</option>
              <option value="sunset">Sunset Glow</option>
            </select>
            <div className="color-preview">
              {colorPalette === 'traditional' && ['#FF0000', '#FFD700', '#FFA500', '#FFFF00'].map((c, i) => (
                <span key={i} style={{ background: c }}></span>
              ))}
              {colorPalette === 'festive' && ['#FF8C42', '#FFD700', '#FF6B9D', '#8B5CF6'].map((c, i) => (
                <span key={i} style={{ background: c }}></span>
              ))}
              {colorPalette === 'pastel' && ['#FFB6C1', '#FFE4B5', '#E0BBE4', '#B0E0E6'].map((c, i) => (
                <span key={i} style={{ background: c }}></span>
              ))}
              {colorPalette === 'royal' && ['#8B008B', '#9370DB', '#BA55D3', '#DDA0DD'].map((c, i) => (
                <span key={i} style={{ background: c }}></span>
              ))}
              {colorPalette === 'ocean' && ['#00CED1', '#1E90FF', '#4169E1', '#6495ED'].map((c, i) => (
                <span key={i} style={{ background: c }}></span>
              ))}
              {colorPalette === 'sunset' && ['#FF4500', '#FF6347', '#FFA500', '#FFD700'].map((c, i) => (
                <span key={i} style={{ background: c }}></span>
              ))}
            </div>
          </div>

          <div className="control-group">
            <label>
              <span className="label-icon">⚙️</span>
              Complexity Level
            </label>
            <select 
              value={complexity} 
              onChange={(e) => setComplexity(e.target.value)}
              className="control-select"
            >
              <option value="simple">Simple (2 Rings)</option>
              <option value="medium">Medium (3 Rings)</option>
              <option value="complex">Complex (5 Rings)</option>
            </select>
          </div>

          <div className="control-group">
            <label>
              <span className="label-icon">✨</span>
              Artistic Style
            </label>
            <select 
              value={style} 
              onChange={(e) => setStyle(e.target.value)}
              className="control-select"
            >
              <option value="mixed">Mixed (Floral + Geometric)</option>
              <option value="geometric">Geometric Patterns</option>
              <option value="floral">Floral Design</option>
            </select>
          </div>

          <div className="control-buttons">
            <motion.button
              className="control-btn generate"
              onClick={generateRangoli}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              ✨ Generate New
            </motion.button>
            <motion.button
              className="control-btn download"
              onClick={handleDownload}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              📥 Download
            </motion.button>

            <motion.button
              className="control-btn clear"
              onClick={handleClear}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🗑️ Clear
            </motion.button>
          </div>

          <div className="rangoli-info">
            <p className="info-text">
              🎨 Generate beautiful rangoli patterns! Select your color palette, complexity level, and artistic style, then click "Generate New" to create unique designs. Each generation creates a completely different pattern!
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Rangoli
