import React from 'react'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section id="top" className="hero" role="region" aria-label="Introduction">
      <div className="container">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Hi, I'm <span className="name">Jean Rachel Romaguerra</span>
        </motion.h1>

        <motion.p className="lead" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
          Entertainment & Multimedia student specializing in <strong>2D animation</strong>, <strong>3D rendering</strong>, and <strong>video & photo editing</strong>.
        </motion.p>

        <motion.div className="hero-ctas" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
          <a href="#projects" className="btn primary">View Projects</a>
          <a href="#contact" className="btn ghost">Get in touch</a>
        </motion.div>
      </div>
    </section>
  )
}
