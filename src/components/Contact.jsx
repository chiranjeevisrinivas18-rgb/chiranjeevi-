import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Github, Linkedin, Mail, Phone, Send } from 'lucide-react'
import Section from './Section'

const contacts = [
  { icon: Mail, label: 'Email', value: 'chiranjeevisrinivas18@gmail.com', href: 'mailto:chiranjeevisrinivas18@gmail.com' },
  { icon: Phone, label: 'Phone', value: '+91-8309611608', href: 'tel:+918309611608' },
  { icon: Linkedin, label: 'LinkedIn', value: 'chiranjeevi-srinivas-hemanth', href: 'https://www.linkedin.com/in/chiranjeevi-srinivas-hemanth' },
  { icon: Github, label: 'GitHub', value: 'chiranjeevisrinivas18-rgb', href: 'https://github.com/chiranjeevisrinivas18-rgb/chiranjeevi-' },
]

export default function Contact() {
  const [status, setStatus] = useState('idle')
  const handleSubmit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.checkValidity()) { form.reportValidity(); return }
    setStatus('sending')
    try {
      const response = await fetch('/__forms.html', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(form)).toString() })
      if (!response.ok) throw new Error('Submission failed')
      form.reset(); setStatus('success')
    } catch { setStatus('error') }
  }
  return (
    <Section id="contact" eyebrow="08 / Contact" title="Let’s Build Something Together" intro="Have a project idea, internship opportunity, collaboration, or just want to connect? Feel free to reach out." className="contact-section">
      <div className="contact-grid">
        <motion.div className="contact-details" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}><h3>Start a conversation.</h3><p>I’m always interested in thoughtful conversations about technology, development, and new opportunities.</p><div className="contact-list">{contacts.map(({ icon: Icon, label, value, href }) => <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"><Icon /><span><small>{label}</small><strong>{value}</strong></span><ArrowUpRight size={17} /></a>)}</div></motion.div>
        <motion.form className="contact-form" name="portfolio-contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={handleSubmit} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} noValidate>
          <input type="hidden" name="form-name" value="portfolio-contact" /><p className="hidden-field"><label>Do not fill this out<input name="bot-field" /></label></p>
          <div className="field-row"><label>Name<input name="name" type="text" autoComplete="name" required minLength="2" placeholder="Your name" /></label><label>Email<input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label></div>
          <label>Subject<input name="subject" type="text" required minLength="3" placeholder="What would you like to discuss?" /></label>
          <label>Message<textarea name="message" required minLength="10" rows="6" placeholder="Tell me a little about your opportunity or idea..." /></label>
          <button className="button primary" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending...' : 'Send Message'} <Send size={17} /></button>
          <div className="form-status" role="status" aria-live="polite">{status === 'success' && 'Thanks — your message was submitted successfully.'}{status === 'error' && 'The message could not be submitted. Please use email or phone instead.'}</div>
        </motion.form>
      </div>
    </Section>
  )
}
