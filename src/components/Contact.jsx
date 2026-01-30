import React, { useState } from 'react'

// Uses Formsubmit's AJAX endpoint to forward messages to your personal email. The service
// will send a verification email to confirm you want to receive messages. You can
// override with VITE_FORM_ENDPOINT if you prefer another service.
const DEFAULT_ENDPOINT = 'https://formsubmit.co/ajax/jean.romaguerra@urios.edu.ph'
const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || DEFAULT_ENDPOINT

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    try {
      const body = new FormData()
      body.append('name', form.name)
      body.append('email', form.email)
      body.append('message', form.message)
      // Helpful metadata for incoming email
      body.append('_subject', `Portfolio message from ${form.name || 'website visitor'}`)
      body.append('_honey', '') // honeypot
      body.append('_captcha', 'false')

      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body
      })

      if (res.ok) {
        setStatus('sent')
        setForm({ name: '', email: '', message: '' })
      } else {
        const data = await res.json().catch(() => ({}))
        setStatus(data.error || 'error')
      }
    } catch (err) {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="contact" aria-labelledby="contact-heading">
      <div className="container">
        <h2 id="contact-heading">Contact</h2>
        <p className="muted">I'm available for collaborative projects and freelance work. Use the form below or email me directly at <a href="mailto:jean.romaguerra@urios.edu.ph">jean.romaguerra@urios.edu.ph</a>.</p>

        <form className="contact-form" onSubmit={handleSubmit} aria-live="polite">
          <label>
            Name
            <input name="name" value={form.name} onChange={handleChange} required minLength={2} />
          </label>
          <label>
            Email
            <input name="email" type="email" value={form.email} onChange={handleChange} required />
          </label>
          <label>
            Message
            <textarea name="message" value={form.message} onChange={handleChange} required rows={6} />
          </label>

          <div className="form-actions">
            <button type="submit" className="btn primary" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
            <div className="status" aria-live="polite">
              {status === 'sent' && <span role="status">Message sent — thanks! ✅</span>}
              {status === 'error' && <span role="alert">There was an error sending. Please try again or email directly.</span>}
            </div>
          </div>
        </form>

        <div className="form-note muted" style={{marginTop:'.5rem',fontSize:'.95rem'}}>
          Note: you will receive a verification email from Formsubmit. Please check your inbox and confirm so messages are delivered to your address.
        </div>
      </div>
    </section>
  )
}
