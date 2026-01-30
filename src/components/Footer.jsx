import React from 'react'

export default function Footer(){
  return (
    <footer className="site-footer">
      <div className="container">
        <p>© {new Date().getFullYear()} Jean Rachel Romaguerra — Entertainment & Multimedia</p>
        <p className="muted">Made with ♥ — Accessible, responsive, and animated</p>
      </div>
    </footer>
  )
}
