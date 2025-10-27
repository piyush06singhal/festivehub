import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiChevronRight, FiStar } from 'react-icons/fi'
import './Traditions.css'

const traditions = [
  {
    id: 1,
    icon: '🪔',
    title: 'Lighting Diyas',
    subtitle: 'The Symbol of Light',
    description: 'Lighting diyas (oil lamps) is the most iconic tradition of Diwali. These small clay lamps filled with oil symbolize the victory of light over darkness and good over evil.',
    significance: 'Represents the triumph of knowledge over ignorance',
    when: 'Throughout all 5 days of Diwali',
    color: 'from-orange-500 to-yellow-500'
  },
  {
    id: 2,
    icon: '🎆',
    title: 'Fireworks',
    subtitle: 'Joy in the Sky',
    description: 'Fireworks are an integral part of Diwali celebrations, symbolizing the joy and excitement of the festival. The colorful displays light up the night sky.',
    significance: 'Celebrates the victory of good over evil with grandeur',
    when: 'Main Diwali night (Day 3)',
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: 3,
    icon: '🙏',
    title: 'Lakshmi Puja',
    subtitle: 'Worship of Prosperity',
    description: 'Goddess Lakshmi is worshipped for wealth, prosperity, and good fortune. Families perform elaborate pujas with offerings of flowers, sweets, and prayers.',
    significance: 'Invites blessings of wealth and prosperity',
    when: 'Main Diwali evening (Day 3)',
    color: 'from-yellow-500 to-orange-500'
  },
  {
    id: 4,
    icon: '🎨',
    title: 'Rangoli Art',
    subtitle: 'Colorful Welcome',
    description: 'Beautiful patterns created at entrances using colored powders, flowers, and rice. These intricate designs welcome guests and deities into homes.',
    significance: 'Brings good luck and positive energy',
    when: 'All days, especially Day 1 & 3',
    color: 'from-pink-500 to-purple-500'
  },
  {
    id: 5,
    icon: '🎁',
    title: 'Gift Exchange',
    subtitle: 'Sharing Love',
    description: 'Gift-giving strengthens bonds between family and friends. Traditional gifts include sweets, dry fruits, decorative items, and modern presents.',
    significance: 'Expresses love, gratitude, and good wishes',
    when: 'Throughout the festival',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 6,
    icon: '🍬',
    title: 'Sweet Delicacies',
    subtitle: 'Taste of Celebration',
    description: 'Preparing and sharing traditional sweets like ladoos, barfi, and gulab jamun is an essential part of Diwali celebrations.',
    significance: 'Sweetens relationships and spreads joy',
    when: 'Prepared days before, shared throughout',
    color: 'from-red-500 to-orange-500'
  }
]

const Traditions = () => {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <div className="traditions-container">
      <motion.h2
        className="section-title"
        initial={{ y: -50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
      >
        Sacred Traditions of Diwali
      </motion.h2>

      <motion.p
        className="traditions-subtitle"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        Discover the beautiful customs that make Diwali special
      </motion.p>

      <div className="traditions-layout">
        {/* Left Side - Tradition List */}
        <div className="traditions-list">
          {traditions.map((tradition, index) => (
            <motion.div
              key={tradition.id}
              className={`tradition-item ${activeIndex === index ? 'active' : ''}`}
              onClick={() => setActiveIndex(index)}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ x: 10 }}
            >
              <div className="item-icon">{tradition.icon}</div>
              <div className="item-content">
                <h3 className="item-title">{tradition.title}</h3>
                <p className="item-subtitle">{tradition.subtitle}</p>
              </div>
              <FiChevronRight className="item-arrow" />
            </motion.div>
          ))}
        </div>

        {/* Right Side - Detailed View */}
        <motion.div
          className="tradition-detail"
          key={activeIndex}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className={`detail-header bg-gradient-to-br ${traditions[activeIndex].color}`}>
            <motion.div
              className="detail-icon"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {traditions[activeIndex].icon}
            </motion.div>
          </div>

          <div className="detail-content">
            <h2 className="detail-title">{traditions[activeIndex].title}</h2>
            <p className="detail-description">{traditions[activeIndex].description}</p>

            <div className="detail-info">
              <div className="info-card">
                <FiStar className="info-icon" />
                <div>
                  <h4>Significance</h4>
                  <p>{traditions[activeIndex].significance}</p>
                </div>
              </div>

              <div className="info-card">
                <span className="info-icon">📅</span>
                <div>
                  <h4>When to Celebrate</h4>
                  <p>{traditions[activeIndex].when}</p>
                </div>
              </div>
            </div>

            <div className="detail-decorations">
              <span className="decoration">✨</span>
              <span className="decoration">🪔</span>
              <span className="decoration">✨</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Traditions
