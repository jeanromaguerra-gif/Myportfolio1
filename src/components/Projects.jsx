import React from 'react'
import { motion } from 'framer-motion'
import projects from '../data/projects'

function ProjectCard({ p }) {
  const imgProps = {
    alt: p.alt || p.title,
    loading: 'lazy',
    decoding: 'async'
  }

  return (
    <motion.article className="card" layout whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} tabIndex={0} aria-labelledby={`${p.id}-title`}>
      <div className="card-media">
        <picture>
          {p.imgWebp && <source srcSet={p.imgWebp} type="image/webp" />}
          {p.srcSet && <img src={p.img} srcSet={p.srcSet} sizes="(max-width:800px) 100vw, 33vw" {...imgProps} />}
          {!p.srcSet && <img src={p.img} {...imgProps} />}
        </picture>
      </div>
      <div className="card-body">
        <h3 id={`${p.id}-title`}>{p.title}</h3>
        <p className="muted">{p.description}</p>
        <div className="tags">
          {p.tags.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="projects" aria-labelledby="projects-heading">
      <div className="container">
        <motion.h2 id="projects-heading" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          Projects
        </motion.h2>
        <motion.div className="grid" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          {projects.map((p) => (
            <ProjectCard p={p} key={p.id} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
