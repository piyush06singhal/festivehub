import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiClock, FiUsers, FiChevronDown, FiChevronUp } from 'react-icons/fi'
import './Recipes.css'

const recipes = [
  {
    name: 'Gulab Jamun',
    emoji: '🍡',
    description: 'Soft, spongy milk-solid balls soaked in rose-flavored sugar syrup.',
    time: '45 min',
    servings: '15 pieces',
    difficulty: 'Medium',
    ingredients: ['Milk powder - 1 cup', 'All-purpose flour - 2 tbsp', 'Ghee - 2 tbsp', 'Sugar - 2 cups', 'Cardamom - 4 pods', 'Rose water - 1 tsp'],
    steps: ['Mix milk powder and flour', 'Add ghee and knead into dough', 'Make small balls', 'Deep fry until golden', 'Soak in sugar syrup']
  },
  {
    name: 'Kaju Katli',
    emoji: '💎',
    description: 'Diamond-shaped cashew fudge, the king of Indian sweets.',
    time: '40 min',
    servings: '30 pieces',
    difficulty: 'Medium',
    ingredients: ['Cashews - 2 cups', 'Sugar - 1 cup', 'Ghee - 2 tbsp', 'Cardamom - 1/2 tsp', 'Silver leaf (optional)'],
    steps: ['Grind cashews to powder', 'Make sugar syrup', 'Mix and cook', 'Roll and cut diamonds', 'Apply silver leaf']
  },
  {
    name: 'Besan Ladoo',
    emoji: '🟡',
    description: 'Round sweet balls made from roasted gram flour and ghee.',
    time: '35 min',
    servings: '25 pieces',
    difficulty: 'Easy',
    ingredients: ['Besan - 2 cups', 'Ghee - 1 cup', 'Powdered sugar - 1.5 cups', 'Cashews - 1/4 cup', 'Cardamom - 1 tsp'],
    steps: ['Roast besan in ghee', 'Add sugar and nuts', 'Mix well', 'Shape into balls', 'Let them set']
  },
  {
    name: 'Jalebi',
    emoji: '🥨',
    description: 'Crispy, spiral-shaped sweet soaked in sugar syrup.',
    time: '30 min',
    servings: '20 pieces',
    difficulty: 'Hard',
    ingredients: ['All-purpose flour - 1 cup', 'Yogurt - 2 tbsp', 'Sugar - 2 cups', 'Saffron - few strands', 'Cardamom - 3 pods', 'Oil for frying'],
    steps: ['Prepare batter with flour and yogurt', 'Ferment for 8 hours', 'Make sugar syrup', 'Pipe spirals in hot oil', 'Soak in warm syrup']
  },
  {
    name: 'Kheer',
    emoji: '🍚',
    description: 'Creamy rice pudding with nuts and saffron.',
    time: '40 min',
    servings: '6 bowls',
    difficulty: 'Easy',
    ingredients: ['Rice - 1/2 cup', 'Milk - 1 liter', 'Sugar - 3/4 cup', 'Cardamom - 1 tsp', 'Saffron - few strands', 'Nuts - 1/4 cup'],
    steps: ['Cook rice in milk', 'Add sugar', 'Simmer until thick', 'Add flavoring', 'Garnish with nuts']
  },
  {
    name: 'Rasgulla',
    emoji: '⚪',
    description: 'Spongy cottage cheese balls in light sugar syrup.',
    time: '50 min',
    servings: '12 pieces',
    difficulty: 'Hard',
    ingredients: ['Milk - 1 liter', 'Lemon juice - 3 tbsp', 'Sugar - 2 cups', 'Cardamom - 3 pods', 'Rose water - 1 tsp'],
    steps: ['Make paneer from milk', 'Knead into smooth dough', 'Shape into balls', 'Boil in sugar syrup', 'Cool and serve']
  }
]

const Recipes = () => {
  const [expandedRecipe, setExpandedRecipe] = useState(null)
  const [filter, setFilter] = useState('all')

  const filteredRecipes = filter === 'all' 
    ? recipes 
    : recipes.filter(r => r.difficulty.toLowerCase() === filter)

  return (
    <div className="recipes-container">
      <motion.h2
        className="section-title"
        initial={{ y: -50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
      >
        Traditional Diwali Sweets
      </motion.h2>

      <motion.p
        className="recipes-subtitle"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        Celebrate with these delicious homemade treats!
      </motion.p>

      <div className="recipe-filters">
        {['all', 'easy', 'medium', 'hard'].map(level => (
          <motion.button
            key={level}
            className={`filter-btn ${filter === level ? 'active' : ''}`}
            onClick={() => setFilter(level)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {level.charAt(0).toUpperCase() + level.slice(1)}
          </motion.button>
        ))}
      </div>

      <div className="recipes-grid">
        {filteredRecipes.map((recipe, index) => (
          <motion.div
            key={index}
            className="recipe-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ y: -10, boxShadow: '0 20px 60px rgba(255, 140, 66, 0.4)' }}
          >
            <div className="recipe-header">
              <div className="recipe-emoji">{recipe.emoji}</div>
              <h3 className="recipe-name">{recipe.name}</h3>
              <span className={`difficulty-badge ${recipe.difficulty.toLowerCase()}`}>
                {recipe.difficulty}
              </span>
            </div>

            <p className="recipe-description">{recipe.description}</p>

            <div className="recipe-meta">
              <div className="meta-item">
                <FiClock />
                <span>{recipe.time}</span>
              </div>
              <div className="meta-item">
                <FiUsers />
                <span>{recipe.servings}</span>
              </div>
            </div>

            <motion.button
              className="expand-btn"
              onClick={() => setExpandedRecipe(expandedRecipe === index ? null : index)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {expandedRecipe === index ? (
                <>View Less <FiChevronUp /></>
              ) : (
                <>View Recipe <FiChevronDown /></>
              )}
            </motion.button>

            <AnimatePresence>
              {expandedRecipe === index && (
                <motion.div
                  className="recipe-details"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="recipe-ingredients">
                    <h4>Ingredients:</h4>
                    <ul>
                      {recipe.ingredients.map((ingredient, i) => (
                        <li key={i}>{ingredient}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="recipe-steps">
                    <h4>Steps:</h4>
                    <ol>
                      {recipe.steps.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default Recipes
