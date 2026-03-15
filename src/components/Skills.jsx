import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Database, TrendingUp, BarChart, PieChart, Settings, Users, Target, Lightbulb } from 'lucide-react'

const skillsData = {
  "Analytics": [
    { name: "Excel", level: 95, icon: <BarChart className="w-6 h-6" /> },
    { name: "Tableau", level: 85, icon: <PieChart className="w-6 h-6" /> },
    { name: "SPSS", level: 80, icon: <TrendingUp className="w-6 h-6" /> },
    { name: "SAP S/4 HANA", level: 75, icon: <Database className="w-6 h-6" /> }
  ],
  "Business Tools": [
    { name: "Jira", level: 90, icon: <Settings className="w-6 h-6" /> },
    { name: "Confluence", level: 85, icon: <Users className="w-6 h-6" /> },
    { name: "Visio", level: 80, icon: <Target className="w-6 h-6" /> },
    { name: "draw.io", level: 85, icon: <Lightbulb className="w-6 h-6" /> }
  ],
  "Marketing": [
    { name: "Market Research", level: 88, icon: <TrendingUp className="w-6 h-6" /> },
    { name: "Customer Segmentation", level: 85, icon: <Users className="w-6 h-6" /> },
    { name: "CRM", level: 80, icon: <Database className="w-6 h-6" /> },
    { name: "Strategic Marketing", level: 90, icon: <Target className="w-6 h-6" /> }
  ]
}

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState("Analytics")
  const [hoveredSkill, setHoveredSkill] = useState(null)

  return (
    <section className="min-h-screen py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 content-layer">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto"
      >
        <motion.h2 
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-4 gradient-text"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Technical Expertise
        </motion.h2>
        
        <motion.p 
          className="text-lg sm:text-xl text-gray-300 text-center mb-8 sm:mb-12 px-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
        >
          Comprehensive skill set in business analytics, tools, and strategic marketing
        </motion.p>

        <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-8 sm:mb-12">
          {Object.keys(skillsData).map((category) => (
            <motion.button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 sm:px-6 sm:py-3 rounded-full font-semibold transition-all duration-300 text-sm sm:text-base ${
                selectedCategory === category
                  ? 'bg-primary text-white neon-glow'
                  : 'glass-morphism text-gray-300 hover:bg-white/10'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </div>

        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {skillsData[selectedCategory].map((skill, index) => (
            <motion.div
              key={skill.name}
              className="skill-card glass-morphism p-4 sm:p-6 rounded-2xl"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              onMouseEnter={() => setHoveredSkill(skill.name)}
              onMouseLeave={() => setHoveredSkill(null)}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center text-white">
                    {skill.icon}
                  </div>
                  <h3 className="text-base sm:text-lg md:text-xl font-semibold text-white">{skill.name}</h3>
                </div>
                <motion.span 
                  className="text-lg sm:text-xl md:text-2xl font-bold text-primary"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3 + index * 0.1, duration: 0.3 }}
                >
                  {skill.level}%
                </motion.span>
              </div>
              
              <div className="relative">
                <div className="w-full h-2 sm:h-3 bg-gray-700 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ delay: 0.5 + index * 0.1, duration: 1, ease: "easeOut" }}
                  />
                </div>
                
                {hoveredSkill === skill.name && (
                  <motion.div
                    className="absolute -top-6 sm:-top-8 left-1/2 transform -translate-x-1/2 bg-primary text-white px-2 py-1 sm:px-3 sm:py-1 rounded-full text-xs sm:text-sm"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    Proficiency: {skill.level}%
                  </motion.div>
                )}
              </div>
              
              <motion.div
                className="mt-3 sm:mt-4 flex gap-1 sm:gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 + index * 0.1, duration: 0.3 }}
              >
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${
                      i < Math.floor(skill.level / 20)
                        ? 'bg-accent'
                        : 'bg-gray-600'
                    }`}
                  />
                ))}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-12 sm:mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 sm:gap-4 glass-morphism px-4 sm:px-8 py-2 sm:py-4 rounded-full">
            <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-gray-300 text-sm sm:text-base">Continuously expanding technical capabilities</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
