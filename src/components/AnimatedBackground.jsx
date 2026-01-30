import React from 'react'
import { motion } from 'framer-motion'

export default function AnimatedBackground() {
  return (
    <div aria-hidden="true" className="bg-anim">
      <motion.div
        className="blob blob-1"
        animate={{ x: [0, -40, 0], y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="blob blob-2"
        animate={{ x: [0, 30, 0], y: [0, 10, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="soft-gradient" />
    </div>
  )
}
