import React from 'react'
import { motion } from 'framer-motion'
import { Briefcase, Calendar, MapPin, Award } from 'lucide-react'

const experiences = [
  {
    title: "Business Analyst",
    company: "Sterling E-Mobility Solutions",
    period: "Feb 2024 – Present",
    location: "Noida, India",
    responsibilities: [
      "Requirement gathering aligned with SDLC and Agile methodologies",
      "Preparing comprehensive BRD, FRD, SRS documentation",
      "Sprint tracking and management using Jira and Confluence",
      "SAP S/4 HANA analytics and reporting for business insights",
      "Stakeholder coordination and cross-functional team collaboration"
    ],
    icon: <Briefcase className="w-6 h-6" />
  },
  {
    title: "Marketing Intern",
    company: "Sort It Outt",
    period: "Jun 2023 – Aug 2023",
    location: "Noida, India",
    responsibilities: [
      "Conducted comprehensive market research and competitive analysis",
      "Customer segmentation and targeting strategies",
      "B2B lead generation and conversion optimization",
      "Campaign performance analysis and ROI tracking",
      "Strategic marketing planning and execution"
    ],
    icon: <Award className="w-6 h-6" />
  }
]

export default function Experience() {
  return (
    <section className="min-h-screen py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 content-layer" id="experience">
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
          Professional Journey
        </motion.h2>
        
        <motion.p 
          className="text-lg sm:text-xl text-gray-300 text-center mb-12 sm:mb-16 px-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
        >
          2+ years of transforming business challenges into data-driven solutions
        </motion.p>

        <div className="relative">
          <div className="timeline-line h-full hidden sm:block"></div>
          
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className={`flex items-center mb-8 sm:mb-12 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'} sm:${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <div className="w-full sm:w-1/2 px-2 sm:px-4">
                <motion.div 
                  className="glass-morphism p-4 sm:p-6 md:p-8 rounded-2xl hover:neon-glow transition-all duration-300"
                  whileHover={{ scale: 1.02, y: -5 }}
                >
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary flex-shrink-0">
                      {exp.icon}
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white">{exp.title}</h3>
                      <p className="text-primary font-semibold text-sm sm:text-base">{exp.company}</p>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-4 sm:mb-6 text-gray-300 text-xs sm:text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                  
                  <ul className="space-y-2 sm:space-y-3">
                    {exp.responsibilities.map((resp, idx) => (
                      <motion.li
                        key={idx}
                        className="flex items-start gap-3 text-gray-300 text-xs sm:text-sm"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1, duration: 0.4 }}
                        viewport={{ once: true }}
                      >
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-accent rounded-full mt-1 sm:mt-2 flex-shrink-0"></div>
                        <span>{resp}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </div>
              
              <div className="hidden sm:block w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center z-10">
                <div className="w-4 h-4 bg-white rounded-full"></div>
              </div>
              
              <div className="w-full sm:w-1/2"></div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
