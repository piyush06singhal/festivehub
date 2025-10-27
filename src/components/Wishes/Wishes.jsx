import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiShare2, FiRefreshCw, FiDownload, FiEdit3, FiHeart } from 'react-icons/fi'
import html2canvas from 'html2canvas'
import './Wishes.css'

const wishCategories = {
  family: [
    "May the divine light of Diwali spread peace, prosperity, happiness, and good health in your family. Happy Diwali!",
    "Wishing you and your family a Diwali filled with love, laughter, and countless blessings.",
    "May this Diwali bring your family closer and fill your home with joy and prosperity.",
    "On this auspicious occasion, may your family be blessed with happiness and success. Happy Diwali!",
    "Sending warm Diwali wishes to you and your loved ones. May your home be filled with light and love.",
    "May the festival of lights illuminate your family's path to success and happiness.",
  ],
  friends: [
    "Happy Diwali to my amazing friend! May your life sparkle with joy and prosperity.",
    "Wishing you a Diwali as bright as your smile and as sweet as your friendship!",
    "May this Diwali bring you endless moments of joy and tons of happiness. Happy Diwali, dear friend!",
    "To my wonderful friend, may your Diwali be filled with beautiful moments and cherished memories.",
    "Celebrating the festival of lights with gratitude for a friend like you. Happy Diwali!",
    "May our friendship shine brighter than the Diwali lights. Wishing you joy and success!",
  ],
  business: [
    "Wishing you a prosperous Diwali! May this festival bring new opportunities and success to your business.",
    "May the divine blessings of Goddess Lakshmi bring wealth and success to your business. Happy Diwali!",
    "Wishing you a Diwali filled with profitable ventures and successful endeavors.",
    "May this Diwali mark the beginning of a prosperous year for your business. Best wishes!",
    "On this auspicious occasion, may your business flourish and reach new heights of success.",
    "Wishing you abundant success and prosperity in all your business ventures. Happy Diwali!",
  ],
  romantic: [
    "You light up my life like a thousand diyas. Happy Diwali, my love!",
    "May our love shine brighter than all the Diwali lights. Happy Diwali, sweetheart!",
    "Celebrating this beautiful festival with the most beautiful person in my life. Happy Diwali!",
    "You are the light of my life. Wishing you a magical Diwali filled with love.",
    "May our love story be as eternal as the festival of lights. Happy Diwali, my dear!",
    "With you, every day feels like Diwali. Wishing you endless happiness, my love!",
  ],
  traditional: [
    "May Goddess Lakshmi bless you with wealth, prosperity, and happiness. Shubh Deepavali!",
    "May the divine light of Diwali remove all darkness from your life. Happy Diwali!",
    "On this sacred occasion, may Lord Ganesha remove all obstacles from your path. Happy Diwali!",
    "May the festival of lights bring spiritual awakening and inner peace. Shubh Deepavali!",
    "Wishing you a blessed Diwali filled with devotion, peace, and divine grace.",
    "May the holy occasion of Diwali bring you closer to spiritual enlightenment. Happy Diwali!",
  ],
  inspirational: [
    "Let this Diwali be the start of a year filled with good luck, good health, and much happiness.",
    "May the light of Diwali fill your life with the glow of happiness and the sparkle of joy.",
    "This Diwali, let's light up not just our homes but also our hearts with kindness and compassion.",
    "May you find the strength to overcome all challenges and the courage to chase your dreams. Happy Diwali!",
    "Let the festival of lights inspire you to spread joy and positivity wherever you go.",
    "May this Diwali illuminate your path to success and guide you towards your goals.",
  ]
}

const wishTemplates = [
  { emoji: '🪔', text: 'May the light of diyas guide you...' },
  { emoji: '✨', text: 'Wishing you a sparkling Diwali...' },
  { emoji: '🎆', text: 'May your life be as colorful as fireworks...' },
  { emoji: '🙏', text: 'Blessed Diwali to you and your family...' },
  { emoji: '💫', text: 'May this festival bring you endless joy...' },
]

const Wishes = () => {
  const [selectedCategory, setSelectedCategory] = useState('family')
  const [currentWish, setCurrentWish] = useState(wishCategories.family[0])
  const [customWish, setCustomWish] = useState('')
  const [showCustomInput, setShowCustomInput] = useState(false)
  const [selectedTemplate, setSelectedTemplate] = useState(0)
  const wishCardRef = useRef(null)

  const generateNewWish = () => {
    const categoryWishes = wishCategories[selectedCategory]
    const randomWish = categoryWishes[Math.floor(Math.random() * categoryWishes.length)]
    setCurrentWish(randomWish)
    setShowCustomInput(false)
  }

  const handleCategoryChange = (category) => {
    setSelectedCategory(category)
    setCurrentWish(wishCategories[category][0])
    setShowCustomInput(false)
  }

  const handleCustomWish = () => {
    if (customWish.trim()) {
      setCurrentWish(customWish)
      setShowCustomInput(false)
    }
  }

  const shareWish = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Diwali Wishes',
        text: currentWish
      })
    } else {
      navigator.clipboard.writeText(currentWish)
      alert('Wish copied to clipboard!')
    }
  }

  const downloadWish = async () => {
    if (wishCardRef.current) {
      const canvas = await html2canvas(wishCardRef.current, {
        backgroundColor: null,
        scale: 2
      })
      const link = document.createElement('a')
      link.download = 'diwali-wish.png'
      link.href = canvas.toDataURL()
      link.click()
    }
  }

  return (
    <div className="wishes-container">
      <motion.h2
        className="section-title"
        initial={{ y: -50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
      >
        Create & Share Diwali Wishes
      </motion.h2>

      <div className="wishes-content">
        {/* Category Selection */}
        <motion.div 
          className="category-selector"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {Object.keys(wishCategories).map((category) => (
            <motion.button
              key={category}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => handleCategoryChange(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </motion.button>
          ))}
        </motion.div>

        {/* Wish Display Card */}
        <motion.div
          ref={wishCardRef}
          className="wish-display-card"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <div className="wish-card-bg">
            <div className="floating-particles">
              {[...Array(20)].map((_, i) => (
                <span key={i} className="particle" style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${3 + Math.random() * 2}s`
                }}>✨</span>
              ))}
            </div>
            
            <div className="wish-content">
              <motion.div 
                className="wish-emoji"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {wishTemplates[selectedTemplate].emoji}
              </motion.div>
              
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentWish}
                  className="wish-text"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  {currentWish}
                </motion.p>
              </AnimatePresence>

              <div className="wish-signature">
                <span className="signature-text">Happy Diwali! 🪔</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Custom Wish Input */}
        <AnimatePresence>
          {showCustomInput && (
            <motion.div
              className="custom-wish-input"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <textarea
                placeholder="Write your own Diwali wish..."
                value={customWish}
                onChange={(e) => setCustomWish(e.target.value)}
                rows={4}
              />
              <motion.button
                className="apply-custom-btn"
                onClick={handleCustomWish}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Apply Custom Wish
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Action Buttons */}
        <div className="wish-actions">
          <motion.button
            className="wish-button generate"
            onClick={generateNewWish}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FiRefreshCw /> Generate New
          </motion.button>
          
          <motion.button
            className="wish-button custom"
            onClick={() => setShowCustomInput(!showCustomInput)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FiEdit3 /> Create Custom
          </motion.button>
          
          <motion.button
            className="wish-button download"
            onClick={downloadWish}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FiDownload /> Download
          </motion.button>
          
          <motion.button
            className="wish-button share"
            onClick={shareWish}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FiShare2 /> Share
          </motion.button>
        </div>

        {/* Template Selector */}
        <div className="template-selector">
          <p className="template-label">Choose Template Style:</p>
          <div className="template-options">
            {wishTemplates.map((template, index) => (
              <motion.button
                key={index}
                className={`template-option ${selectedTemplate === index ? 'active' : ''}`}
                onClick={() => setSelectedTemplate(index)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                {template.emoji}
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Wishes
