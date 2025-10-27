import { useRef, useMemo } from 'react'
import * as THREE from 'three'

const colorPalettes = {
  traditional: {
    name: 'Traditional',
    colors: ['#FF0000', '#FFD700', '#FFA500', '#FFFF00', '#FF69B4', '#FF1493']
  },
  festive: {
    name: 'Festive Brights',
    colors: ['#FF8C42', '#FFD700', '#FF6B9D', '#8B5CF6', '#00CED1', '#FF1493']
  },
  pastel: {
    name: 'Pastel Dreams',
    colors: ['#FFB6C1', '#FFE4B5', '#E0BBE4', '#FFDAB9', '#B0E0E6', '#F0E68C']
  },
  royal: {
    name: 'Royal Purple',
    colors: ['#8B008B', '#9370DB', '#BA55D3', '#DDA0DD', '#EE82EE', '#DA70D6']
  },
  ocean: {
    name: 'Ocean Blue',
    colors: ['#00CED1', '#1E90FF', '#4169E1', '#6495ED', '#87CEEB', '#B0E0E6']
  },
  sunset: {
    name: 'Sunset Glow',
    colors: ['#FF4500', '#FF6347', '#FF7F50', '#FFA500', '#FFD700', '#FFFF00']
  }
}

const RangoliGenerator = ({ colorPalette = 'traditional', complexity = 'medium', style = 'mixed', seed = 0 }) => {
  const groupRef = useRef()
  
  const complexityConfig = {
    simple: { layers: 3, petalsPerLayer: 8, details: 12, radius: 3 },
    medium: { layers: 5, petalsPerLayer: 12, details: 24, radius: 4 },
    complex: { layers: 8, petalsPerLayer: 16, details: 36, radius: 5 }
  }
  
  const config = complexityConfig[complexity] || complexityConfig.medium
  const colors = colorPalettes[colorPalette]?.colors || colorPalettes.traditional.colors
  
  // Seeded random for consistent generation
  const seededRandom = (seed) => {
    const x = Math.sin(seed++) * 10000
    return x - Math.floor(x)
  }
  
  const rangoliPattern = useMemo(() => {
    const patterns = []
    let currentSeed = seed
    
    // Center mandala circle
    patterns.push(
      <mesh key="center-core" position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 0.1, 32]} />
        <meshStandardMaterial 
          color={colors[0]} 
          emissive={colors[0]}
          emissiveIntensity={0.6}
          metalness={0.3}
          roughness={0.4}
        />
      </mesh>
    )
    
    // Decorative center ring
    patterns.push(
      <mesh key="center-ring" position={[0, 0.06, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.4, 0.6, 32]} />
        <meshStandardMaterial 
          color={colors[1]} 
          emissive={colors[1]}
          emissiveIntensity={0.5}
          side={THREE.DoubleSide}
        />
      </mesh>
    )
    
    // Generate layers based on complexity
    for (let layer = 0; layer < config.layers; layer++) {
      const layerRadius = 0.8 + layer * 0.6
      const petalCount = config.petalsPerLayer + layer * 2
      const layerHeight = 0.02 * (layer + 1)
      const colorIndex = layer % colors.length
      
      // Main petals/shapes for this layer
      for (let i = 0; i < petalCount; i++) {
        const angle = (i / petalCount) * Math.PI * 2
        const x = Math.cos(angle) * layerRadius
        const z = Math.sin(angle) * layerRadius
        const randomOffset = seededRandom(currentSeed++) * 0.1
        
        if (style === 'floral' || (style === 'mixed' && layer % 2 === 0)) {
          // Lotus petal design
          patterns.push(
            <group key={`petal-${layer}-${i}`} position={[x, layerHeight, z]} rotation={[0, angle, 0]}>
              <mesh>
                <coneGeometry args={[0.25 + randomOffset, 0.5, 8]} />
                <meshStandardMaterial 
                  color={colors[colorIndex]}
                  emissive={colors[colorIndex]}
                  emissiveIntensity={0.4}
                  metalness={0.2}
                  roughness={0.6}
                />
              </mesh>
              {/* Petal tip decoration */}
              <mesh position={[0, 0.3, 0]}>
                <sphereGeometry args={[0.08, 8, 8]} />
                <meshStandardMaterial 
                  color={colors[(colorIndex + 1) % colors.length]}
                  emissive={colors[(colorIndex + 1) % colors.length]}
                  emissiveIntensity={0.7}
                />
              </mesh>
            </group>
          )
        } else {
          // Geometric diamond/square design
          patterns.push(
            <mesh 
              key={`geo-${layer}-${i}`} 
              position={[x, layerHeight, z]} 
              rotation={[0, angle + Math.PI / 4, 0]}
            >
              <boxGeometry args={[0.2, 0.2, 0.2]} />
              <meshStandardMaterial 
                color={colors[colorIndex]}
                emissive={colors[colorIndex]}
                emissiveIntensity={0.5}
                metalness={0.4}
                roughness={0.5}
              />
            </mesh>
          )
        }
        
        // Add connecting dots between petals
        const midAngle = angle + (Math.PI / petalCount)
        const midX = Math.cos(midAngle) * (layerRadius + 0.2)
        const midZ = Math.sin(midAngle) * (layerRadius + 0.2)
        
        patterns.push(
          <mesh key={`dot-${layer}-${i}`} position={[midX, layerHeight + 0.02, midZ]}>
            <sphereGeometry args={[0.06, 8, 8]} />
            <meshStandardMaterial 
              color={colors[(colorIndex + 2) % colors.length]}
              emissive={colors[(colorIndex + 2) % colors.length]}
              emissiveIntensity={0.8}
            />
          </mesh>
        )
      }
      
      // Connecting ring for this layer
      patterns.push(
        <mesh key={`ring-${layer}`} position={[0, layerHeight, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[layerRadius - 0.15, layerRadius + 0.15, 64]} />
          <meshStandardMaterial 
            color={colors[colorIndex]} 
            emissive={colors[colorIndex]}
            emissiveIntensity={0.3}
            side={THREE.DoubleSide}
            transparent
            opacity={0.8}
          />
        </mesh>
      )
      
      // Decorative stars at cardinal points for outer layers
      if (layer >= config.layers - 2) {
        const starCount = 8
        for (let s = 0; s < starCount; s++) {
          const starAngle = (s / starCount) * Math.PI * 2
          const starRadius = layerRadius + 0.4
          const starX = Math.cos(starAngle) * starRadius
          const starZ = Math.sin(starAngle) * starRadius
          
          patterns.push(
            <group key={`star-${layer}-${s}`} position={[starX, layerHeight + 0.03, starZ]} rotation={[0, starAngle, 0]}>
              <mesh>
                <coneGeometry args={[0.15, 0.35, 4]} />
                <meshStandardMaterial 
                  color={colors[(colorIndex + 3) % colors.length]}
                  emissive={colors[(colorIndex + 3) % colors.length]}
                  emissiveIntensity={0.7}
                />
              </mesh>
            </group>
          )
        }
      }
    }
    
    // Outer decorative circle with detailed patterns
    const outerRadius = config.radius
    const outerDetails = config.details
    
    for (let i = 0; i < outerDetails; i++) {
      const angle = (i / outerDetails) * Math.PI * 2
      const x = Math.cos(angle) * outerRadius
      const z = Math.sin(angle) * outerRadius
      const colorIndex = i % colors.length
      
      // Alternating large and small decorations
      if (i % 2 === 0) {
        // Large peacock feather style
        patterns.push(
          <group key={`feather-${i}`} position={[x, 0.08, z]} rotation={[0, angle, 0]}>
            {/* Feather base */}
            <mesh>
              <sphereGeometry args={[0.25, 16, 16]} />
              <meshStandardMaterial 
                color={colors[colorIndex]}
                emissive={colors[colorIndex]}
                emissiveIntensity={0.5}
              />
            </mesh>
            {/* Feather eye */}
            <mesh position={[0, 0, 0.1]}>
              <sphereGeometry args={[0.15, 16, 16]} />
              <meshStandardMaterial 
                color={colors[(colorIndex + 1) % colors.length]}
                emissive={colors[(colorIndex + 1) % colors.length]}
                emissiveIntensity={0.7}
              />
            </mesh>
            {/* Feather center dot */}
            <mesh position={[0, 0, 0.2]}>
              <sphereGeometry args={[0.06, 8, 8]} />
              <meshStandardMaterial 
                color={colors[(colorIndex + 2) % colors.length]}
                emissive={colors[(colorIndex + 2) % colors.length]}
                emissiveIntensity={0.9}
              />
            </mesh>
          </group>
        )
      } else {
        // Small flower buds
        patterns.push(
          <mesh key={`bud-${i}`} position={[x, 0.06, z]}>
            <sphereGeometry args={[0.12, 8, 8]} />
            <meshStandardMaterial 
              color={colors[colorIndex]}
              emissive={colors[colorIndex]}
              emissiveIntensity={0.6}
            />
          </mesh>
        )
      }
    }
    
    // Ground base plate
    patterns.push(
      <mesh key="base-plate" position={[0, -0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[outerRadius + 0.5, 64]} />
        <meshStandardMaterial 
          color="#2a2a2a"
          roughness={0.9}
          metalness={0.1}
        />
      </mesh>
    )
    
    // Decorative border dots
    const borderDots = 48
    for (let i = 0; i < borderDots; i++) {
      const angle = (i / borderDots) * Math.PI * 2
      const radius = outerRadius + 0.6
      const x = Math.cos(angle) * radius
      const z = Math.sin(angle) * radius
      
      patterns.push(
        <mesh key={`border-dot-${i}`} position={[x, 0.04, z]}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshStandardMaterial 
            color={colors[i % colors.length]}
            emissive={colors[i % colors.length]}
            emissiveIntensity={0.8}
          />
        </mesh>
      )
    }
    
    return patterns
  }, [colorPalette, complexity, style, colors, seed, config])
  
  return (
    <group ref={groupRef}>
      {rangoliPattern}
      
      {/* Enhanced lighting setup */}
      <pointLight position={[0, 5, 0]} intensity={1} color="#ffffff" />
      <pointLight position={[5, 3, 5]} intensity={0.6} color={colors[0]} />
      <pointLight position={[-5, 3, -5]} intensity={0.6} color={colors[1]} />
      <pointLight position={[5, 3, -5]} intensity={0.5} color={colors[2]} />
      <pointLight position={[-5, 3, 5]} intensity={0.5} color={colors[3]} />
      <spotLight position={[0, 8, 0]} intensity={0.8} angle={0.6} penumbra={0.5} />
    </group>
  )
}

export default RangoliGenerator
