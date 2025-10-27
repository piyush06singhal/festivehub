import { useEffect, useRef } from 'react'

const Fireworks = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles = []
    const colors = ['#FF8C42', '#FFD700', '#FF6B9D', '#8B5CF6', '#FFA500']

    class Particle {
      constructor(x, y, color) {
        this.x = x
        this.y = y
        this.color = color
        this.velocity = {
          x: (Math.random() - 0.5) * 8,
          y: (Math.random() - 0.5) * 8
        }
        this.alpha = 1
        this.decay = Math.random() * 0.015 + 0.015
        this.size = Math.random() * 3 + 1
      }

      update() {
        this.velocity.y += 0.1
        this.x += this.velocity.x
        this.y += this.velocity.y
        this.alpha -= this.decay
      }

      draw() {
        ctx.save()
        ctx.globalAlpha = this.alpha
        ctx.fillStyle = this.color
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }
    }

    function createFirework(x, y) {
      const particleCount = 50
      const color = colors[Math.floor(Math.random() * colors.length)]
      
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle(x, y, color))
      }
    }

    function animate() {
      ctx.fillStyle = 'rgba(15, 15, 15, 0.1)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      particles.forEach((particle, index) => {
        if (particle.alpha <= 0) {
          particles.splice(index, 1)
        } else {
          particle.update()
          particle.draw()
        }
      })

      requestAnimationFrame(animate)
    }

    // Auto-generate fireworks
    const interval = setInterval(() => {
      const x = Math.random() * canvas.width
      const y = Math.random() * canvas.height * 0.5
      createFirework(x, y)
    }, 2000)

    // Click to create fireworks
    const handleClick = (e) => {
      createFirework(e.clientX, e.clientY)
    }

    canvas.addEventListener('click', handleClick)
    animate()

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    window.addEventListener('resize', handleResize)

    return () => {
      clearInterval(interval)
      canvas.removeEventListener('click', handleClick)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'auto',
        zIndex: 5
      }}
    />
  )
}

export default Fireworks
