import { useState, useEffect } from 'react'
import Navbar from './components/Navbar/Navbar'
import Home from './components/Home/Home'
import Traditions from './components/Traditions/Traditions'
import Timeline from './components/Timeline/Timeline'
import Wishes from './components/Wishes/Wishes'
import Rangoli from './components/Rangoli/Rangoli'
import Games from './components/Games/Games'
import Recipes from './components/Recipes/Recipes'
import VirtualPuja from './components/VirtualPuja/VirtualPuja'
import LoadingScreen from './components/shared/LoadingScreen'
import BackToTop from './components/shared/BackToTop'
import './App.css'

function App() {
  const [loading, setLoading] = useState(true)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    setTimeout(() => setLoading(false), 2500)
  }, [])

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px',
      threshold: 0
    }

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)

    const sections = document.querySelectorAll('section[id]')
    sections.forEach((section) => observer.observe(section))

    return () => {
      sections.forEach((section) => observer.unobserve(section))
    }
  }, [loading])

  if (loading) {
    return <LoadingScreen />
  }

  return (
    <div className="App">
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
      
      <main>
        <section id="home">
          <Home />
        </section>
        
        <section id="traditions">
          <Traditions />
        </section>
        
        <section id="timeline">
          <Timeline />
        </section>
        
        <section id="wishes">
          <Wishes />
        </section>
        
        <section id="rangoli">
          <Rangoli />
        </section>
        
        <section id="games">
          <Games />
        </section>
        
        <section id="recipes">
          <Recipes />
        </section>
        
        <section id="puja">
          <VirtualPuja />
        </section>
      </main>
      
      <BackToTop />
    </div>
  )
}

export default App
