import React, { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Box, Sphere } from '@react-three/drei'
import { motion } from 'framer-motion'
import { Download, Mail, User } from 'lucide-react'

function Avatar() {
  const meshRef = useRef()
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    meshRef.current.rotation.y = Math.sin(time * 0.3) * 0.1
    meshRef.current.position.y = Math.sin(time * 0.5) * 0.1
  })

  return (
    <group ref={meshRef}>
      <Sphere args={[1.2, 64, 64]} position={[0, 0, 0]}>
        <meshStandardMaterial 
          color="#7C3AED" 
          emissive="#7C3AED" 
          emissiveIntensity={0.2}
          metalness={0.8}
          roughness={0.2}
        />
      </Sphere>
      <Sphere args={[0.3, 32, 32]} position={[0, 1.8, 0]}>
        <meshStandardMaterial 
          color="#06B6D4" 
          emissive="#06B6D4" 
          emissiveIntensity={0.3}
          metalness={0.9}
          roughness={0.1}
        />
      </Sphere>
      <Box args={[0.8, 0.1, 0.8]} position={[0, -1.5, 0]}>
        <meshStandardMaterial 
          color="#F59E0B" 
          emissive="#F59E0B" 
          emissiveIntensity={0.1}
          metalness={0.7}
          roughness={0.3}
        />
      </Box>
    </group>
  )
}

export default function Hero3D() {
  const [isHovered, setIsHovered] = useState(false)

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="h-screen flex flex-col items-center justify-center text-center relative content-layer pt-32 sm:pt-40" id="hero">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="z-10 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto"
      >
        <motion.h1 
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 gradient-text"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          Ritika Katara
        </motion.h1>
        
        <motion.p 
          className="text-lg sm:text-xl md:text-2xl mb-8 text-gray-300 px-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          Business Analyst | MBA – Business Analytics & Marketing
        </motion.p>
        
        <motion.p 
          className="text-lg mb-4 text-primary max-w-2xl mx-auto px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          Transforming business data into strategic decisions
        </motion.p>

        <motion.p 
          className="text-base sm:text-lg text-gray-300 max-w-3xl mx-auto px-4 mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          MBA postgraduate and Business Analyst with 2+ years of experience in key account management, CRM, and business analytics, driving customer relationships, stakeholder coordination, and revenue-focused outcomes. Skilled in Excel, Tableau, SAP S/4 HANA, and market analysis, with a strong track record in reporting, customer segmentation, and data-driven decision-making.
        </motion.p>

        <motion.div 
          className="flex flex-col gap-3 sm:gap-4 justify-center items-center px-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <motion.button
            onClick={() => scrollToSection('experience')}
            className="glass-morphism px-6 py-3 sm:px-8 sm:py-4 rounded-full flex items-center gap-2 hover:neon-glow transition-all duration-300 text-sm sm:text-base w-full sm:w-auto max-w-xs"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
          >
            <User size={18} />
            Explore Portfolio
          </motion.button>
          
          <motion.button
            onClick={() => window.open('https://drive.google.com/drive/folders/1z14T0usg2mYFRPWN8D1km7J5Lm0yU3O7', '_blank')}
            className="bg-primary px-6 py-3 sm:px-8 sm:py-4 rounded-full flex items-center gap-2 hover:bg-primary/80 transition-all duration-300 text-sm sm:text-base w-full sm:w-auto max-w-xs"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Download size={18} />
            Download Resume
          </motion.button>
          
          <motion.button
            onClick={() => scrollToSection('contact')}
            className="border border-secondary px-6 py-3 sm:px-8 sm:py-4 rounded-full flex items-center gap-2 hover:bg-secondary/20 transition-all duration-300 text-sm sm:text-base w-full sm:w-auto max-w-xs"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Mail size={18} />
            Contact Me
          </motion.button>
        </motion.div>
      </motion.div>

      <motion.div 
        className="w-full h-[300px] sm:h-[350px] md:h-[400px] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 1 }}
      >
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} color="#7C3AED" />
          <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#06B6D4" />
          <pointLight position={[0, 5, 0]} intensity={0.8} color="#F59E0B" />
          <Avatar />
          <OrbitControls 
            enableZoom={false} 
            enablePan={false}
            autoRotate={isHovered}
            autoRotateSpeed={2}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 3}
          />
        </Canvas>
      </motion.div>

      <motion.div 
        className="scroll-indicator"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-bounce"></div>
        </div>
      </motion.div>
    </section>
  )
}
