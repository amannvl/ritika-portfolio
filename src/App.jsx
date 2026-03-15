import React from 'react'
import Hero3D from './components/Hero3D'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Education from './components/Education'
import Contact from './components/Contact'
import ParticlesBg from './components/ParticlesBg'
import { useScrollAnimations } from './hooks/useScrollAnimations'

function App() {
  useScrollAnimations()

  return (
    <div className="relative">
      <ParticlesBg />
      <Hero3D />
      <Experience />
      <Skills />
      <Education />
      <Contact />
    </div>
  )
}

export default App
