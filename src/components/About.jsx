import React from 'react'
import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-heading">
      <div className="container">
        <motion.h2 id="about-heading" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          About Me
        </motion.h2>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.1 }} viewport={{ once: true }}>
          I'm a creative focused on storytelling through animation and video. I work across 2D frame-by-frame animation, 3D rendering pipelines, and post-production for video and photo. I'm passionate about combining traditional principles with modern tools to craft expressive, polished media.
        </motion.p>
      </div>
    </section>
  )
}
