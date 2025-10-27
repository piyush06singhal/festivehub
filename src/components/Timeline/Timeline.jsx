import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import './Timeline.css'

const timelineData = [
  {
    day: 1,
    name: 'Dhanteras',
    date: '13th Kartik',
    icon: '💰',
    color: 'from-yellow-400 to-orange-500',
    title: 'The Beginning of Prosperity',
    description: 'The auspicious festival of Dhanteras marks the beginning of Diwali celebrations. We worship Lord Dhanvantari and Goddess Lakshmi.',
    rituals: ['Buy gold or silver', 'Light diyas', 'Clean homes', 'Worship Lakshmi'],
    significance: 'Marks the start of Diwali, symbolizes wealth and health'
  },
  {
    day: 2,
    name: 'Naraka Chaturdashi',
    date: 'Choti Diwali',
    icon: '⚔️',
    color: 'from-purple-500 to-pink-500',
    title: 'Victory of Good Over Evil',
    description: 'Celebrates Lord Krishna\'s victory over demon Narakasura. Early morning oil baths and lighting lamps dispel darkness.',
    rituals: ['Oil bath before sunrise', 'Light lamps', 'Wear new clothes', 'Prepare sweets'],
    significance: 'Triumph of good over evil, preparation for main Diwali'
  },
  {
    day: 3,
    name: 'Lakshmi Puja',
    date: 'Main Diwali',
    icon: '🪔',
    color: 'from-orange-500 to-red-500',
    title: 'The Grand Celebration',
    description: 'The main day! Goddess Lakshmi is worshipped for wealth and prosperity. Homes glow with diyas, families gather, fireworks light the sky.',
    rituals: ['Lakshmi Puja', 'Light diyas everywhere', 'Fireworks', 'Share sweets', 'Family gathering'],
    significance: 'Most important day, celebrates prosperity and light'
  },
  {
    day: 4,
    name: 'Govardhan Puja',
    date: 'Annakut',
    icon: '⛰️',
    color: 'from-green-500 to-blue-500',
    title: 'Gratitude to Nature',
    description: 'Commemorates Lord Krishna lifting Govardhan mountain. Devotees create replicas and worship them, showing gratitude to nature.',
    rituals: ['Create Govardhan', 'Offer food', 'Worship cows', 'Community feast'],
    significance: 'Devotion to nature and environmental protection'
  },
  {
    day: 5,
    name: 'Bhai Dooj',
    date: 'Yama Dwitiya',
    icon: '👫',
    color: 'from-pink-500 to-purple-500',
    title: 'Celebration of Sibling Love',
    description: 'Strengthens the bond between brothers and sisters. Sisters pray for brothers\' well-being, brothers vow protection.',
    rituals: ['Tilak ceremony', 'Exchange gifts', 'Share sweets', 'Family meals'],
    significance: 'Celebrates sibling love and family bonds'
  }
]

const Timeline = () => {
  const [currentDay, setCurrentDay] = useState(0)
  const scrollRef = useRef(null)

  const nextDay = () => {
    if (currentDay < timelineData.length - 1) {
      setCurrentDay(currentDay + 1)
    }
  }

  const prevDay = () => {
    if (currentDay > 0) {
      setCurrentDay(currentDay - 1)
    }
  }

  return (
    <div className="timeline-container">
      <motion.h2
        className="section-title"
        initial={{ y: -50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
      >
        Journey Through 5 Days of Diwali
      </motion.h2>

      <motion.p
        className="timeline-subtitle"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        Experience the story of each sacred day
      </motion.p>

      {/* Day Navigator */}
      <div className="day-navigator">
        {timelineData.map((day, index) => (
          <motion.button
            key={index}
            className={`day-dot ${currentDay === index ? 'active' : ''}`}
            onClick={() => setCurrentDay(index)}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          >
            <span className="dot-number">Day {day.day}</span>
            <span className="dot-icon">{day.icon}</span>
          </motion.button>
        ))}
      </div>

      {/* Main Content */}
      <div className="timeline-content">
        <motion.button
          className="nav-button prev"
          onClick={prevDay}
          disabled={currentDay === 0}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <FiChevronLeft />
        </motion.button>

        <motion.div
          key={currentDay}
          className="day-card"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.5 }}
        >
          <div className={`card-header bg-gradient-to-br ${timelineData[currentDay].color}`}>
            <motion.div
              className="header-icon"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {timelineData[currentDay].icon}
            </motion.div>
            <div className="header-info">
              <span className="day-badge">Day {timelineData[currentDay].day}</span>
              <h2 className="day-name">{timelineData[currentDay].name}</h2>
              <p className="day-date">{timelineData[currentDay].date}</p>
            </div>
          </div>

          <div className="card-body">
            <h3 className="card-title">{timelineData[currentDay].title}</h3>
            <p className="card-description">{timelineData[currentDay].description}</p>

            <div className="card-section">
              <h4 className="section-title-small">🎯 Key Rituals</h4>
              <div className="rituals-grid">
                {timelineData[currentDay].rituals.map((ritual, index) => (
                  <motion.div
                    key={index}
                    className="ritual-item"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <span className="ritual-check">✓</span>
                    <span>{ritual}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="card-section">
              <h4 className="section-title-small">✨ Significance</h4>
              <p className="significance-text">{timelineData[currentDay].significance}</p>
            </div>
          </div>
        </motion.div>

        <motion.button
          className="nav-button next"
          onClick={nextDay}
          disabled={currentDay === timelineData.length - 1}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <FiChevronRight />
        </motion.button>
      </div>

      {/* Progress Indicator */}
      <div className="progress-indicator">
        <div className="progress-bar">
          <motion.div
            className="progress-fill"
            initial={{ width: '0%' }}
            animate={{ width: `${((currentDay + 1) / timelineData.length) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
        <p className="progress-text">
          Day {currentDay + 1} of {timelineData.length}
        </p>
      </div>
    </div>
  )
}

export default Timeline
