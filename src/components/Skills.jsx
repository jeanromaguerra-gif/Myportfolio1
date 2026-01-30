import React from 'react'
import { motion } from 'framer-motion'
import { FaPaintBrush, FaCubes, FaVideo } from 'react-icons/fa'

const skills = [
  { icon: <FaPaintBrush />, title: '2D Animation', text: 'Frame-by-frame, rigging, storyboards' },
  { icon: <FaCubes />, title: '3D Rendering', text: 'Modeling basics, lighting, rendering' },
  { icon: <FaVideo />, title: 'Edit & Post', text: 'Video editing, color grading, compositing' }
]

export default function Skills() {
  return (
    <section id="skills" className="skills" aria-labelledby="skills-heading">
      <div className="container">
        <motion.h2 id="skills-heading" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          Skills & Tools
        </motion.h2>
        <div className="skills-grid">
          {skills.map((s) => (
            <motion.div key={s.title} className="skill" whileHover={{ y: -6 }} whileTap={{ scale: 0.98 }} tabIndex={0}>
              <div className="skill-icon">{s.icon}</div>
              <h4>{s.title}</h4>
              <p className="muted">{s.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
