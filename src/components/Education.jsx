import React from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, Trophy, Star, Award } from 'lucide-react'

const educationData = [
  {
    degree: "MBA – Marketing & Business Analytics",
    institution: "GLA University",
    period: "2021 – 2023",
    achievement: "Gold Medalist",
    cgpa: "CGPA 9.2",
    icon: <GraduationCap className="w-8 h-8" />
  },
  {
    degree: "B.Sc Physics (Hons)",
    institution: "GLA University",
    period: "2018 – 2021",
    achievement: "Gold Medalist",
    cgpa: "",
    icon: <Trophy className="w-8 h-8" />
  },
  {
    degree: "12th Grade",
    institution: "Delhi Public School",
    period: "2017 – 2018",
    achievement: "Gold Medalist",
    cgpa: "",
    icon: <Star className="w-8 h-8" />
  },
  {
    degree: "10th Grade",
    institution: "Delhi Public School",
    period: "2015 – 2016",
    achievement: "Gold Medalist",
    cgpa: "",
    icon: <Award className="w-8 h-8" />
  }
]

const projectData = {
  title: "Study on Factors Affecting Influencer Marketing",
  description: "Comprehensive research analyzing consumer behavior and strategic marketing insights in the digital influencer ecosystem.",
  methodologies: [
    "Consumer behavior research and analysis",
    "SPSS factor analysis for data interpretation",
    "Strategic marketing insights development",
    "Statistical modeling of influencer impact"
  ],
  outcomes: [
    "Identified key factors influencing consumer decisions",
    "Developed predictive models for campaign effectiveness",
    "Created strategic framework for influencer partnerships"
  ]
}

export default function Education() {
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
          Academic Excellence
        </motion.h2>
        
        <motion.p 
          className="text-lg sm:text-xl text-gray-300 text-center mb-12 sm:mb-16 px-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
        >
          4× Gold Medalist with consistent academic achievement
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              className="glass-morphism p-4 sm:p-6 md:p-8 rounded-2xl hover:neon-glow transition-all duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-accent to-primary rounded-xl flex items-center justify-center text-white flex-shrink-0">
                  {edu.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-2">{edu.degree}</h3>
                  <p className="text-primary font-semibold mb-1 text-sm sm:text-base">{edu.institution}</p>
                  <p className="text-gray-300 mb-3 text-xs sm:text-sm">{edu.period}</p>
                  
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-3">
                    <div className="flex items-center gap-1 sm:gap-2">
                      <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
                      <span className="text-accent font-bold text-xs sm:text-sm">{edu.achievement}</span>
                    </div>
                    {edu.cgpa && (
                      <div className="flex items-center gap-1 sm:gap-2">
                        <Star className="w-4 h-4 sm:w-5 sm:h-5 text-secondary" />
                        <span className="text-secondary font-semibold text-xs sm:text-sm">{edu.cgpa}</span>
                      </div>
                    )}
                  </div>
                  
                  <motion.div
                    className="flex gap-1 sm:gap-2"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: 0.3 + index * 0.1, duration: 0.3 }}
                    viewport={{ once: true }}
                  >
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-3 h-3 sm:w-4 sm:h-4 text-accent fill-current"
                      />
                    ))}
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="glass-morphism p-6 sm:p-8 md:p-12 rounded-3xl"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="text-center mb-6 sm:mb-8"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl sm:text-3xl font-bold gradient-text mb-3 sm:mb-4">Academic Project</h3>
            <h4 className="text-xl sm:text-2xl text-white mb-2 px-4">{projectData.title}</h4>
            <p className="text-gray-300 max-w-3xl mx-auto px-4 text-sm sm:text-base">{projectData.description}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h5 className="text-lg sm:text-xl font-semibold text-primary mb-3 sm:mb-4">Research Methodologies</h5>
              <ul className="space-y-2 sm:space-y-3">
                {projectData.methodologies.map((method, index) => (
                  <motion.li
                    key={index}
                    className="flex items-start gap-3 text-gray-300 text-xs sm:text-sm"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.1, duration: 0.4 }}
                    viewport={{ once: true }}
                  >
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-secondary rounded-full mt-1 sm:mt-2 flex-shrink-0"></div>
                    <span>{method}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h5 className="text-lg sm:text-xl font-semibold text-accent mb-3 sm:mb-4">Key Outcomes</h5>
              <ul className="space-y-2 sm:space-y-3">
                {projectData.outcomes.map((outcome, index) => (
                  <motion.li
                    key={index}
                    className="flex items-start gap-3 text-gray-300 text-xs sm:text-sm"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.1, duration: 0.4 }}
                    viewport={{ once: true }}
                  >
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-accent rounded-full mt-1 sm:mt-2 flex-shrink-0"></div>
                    <span>{outcome}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          className="mt-12 sm:mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 sm:gap-4 bg-gradient-to-r from-accent to-primary px-4 sm:px-8 py-2 sm:py-4 rounded-full">
            <Trophy className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            <span className="text-white font-bold text-sm sm:text-base">4× Gold Medalist Achievement</span>
            <Trophy className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
