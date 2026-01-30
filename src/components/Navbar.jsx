import React, { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { HiMenu, HiX } from 'react-icons/hi'
import useLockBodyScroll from '../hooks/useLockBodyScroll'

const navItems = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' }
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const btnRef = useRef(null)
  const firstRef = useRef(null)
  const overlayRef = useRef(null)

  useLockBodyScroll(open)

  const handleNav = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setOpen(false)
    btnRef.current?.focus()
  }

  useEffect(() => {
    if (!open) return

    const focusable = () => overlayRef.current?.querySelectorAll('a, button, [tabindex]:not([tabindex="-1"])') || []

    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        btnRef.current?.focus()
      }

      if (e.key === 'Tab') {
        const nodes = focusable()
        if (nodes.length === 0) return
        const first = nodes[0]
        const last = nodes[nodes.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault(); last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault(); first.focus()
        }
      }
    }

    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="nav" role="banner">
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="nav-inner">
        <div className="brand">
          <a href="#top" aria-label="Jean Rachel Romaguerra - Home">Jean Rachel Romaguerra</a>
        </div>

        <nav aria-label="Primary" className="site-nav">
          <ul>
            {navItems.map((n) => (
              <li key={n.id}>
                <button className="nav-link" onClick={() => handleNav(n.id)}>{n.label}</button>
              </li>
            ))}
          </ul>
        </nav>

        <button
          ref={btnRef}
          className="mobile-menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <HiX size={22} /> : <HiMenu size={22} />}
        </button>
      </div>

      {open && (
        <motion.div
          className="mobile-menu-overlay"
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="mobile-menu-content" ref={overlayRef}>
            <nav aria-label="Mobile">
              <ul>
                {navItems.map((n, i) => (
                  <li key={n.id}>
                    <button
                      ref={i === 0 ? firstRef : null}
                      className="nav-link mobile"
                      onClick={() => handleNav(n.id)}
                    >
                      {n.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mobile-menu-footer">
              <a className="btn primary" href="#contact" onClick={() => setOpen(false)}>Contact</a>
            </div>
          </div>

          <button className="overlay-backdrop" aria-hidden="true" onClick={() => setOpen(false)} />
        </motion.div>
      )}
    </header>
  )
}
