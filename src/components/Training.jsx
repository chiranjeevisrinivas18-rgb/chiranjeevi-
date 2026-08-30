import { motion } from 'framer-motion'
import { Check, Figma } from 'lucide-react'
import Section from './Section'

const process = ['Empathize', 'Define', 'Ideate', 'Prototype', 'Test']
const points = ['Applied design thinking methodologies to analyze user problems', 'Developed user-centered solutions', 'Completed an end-to-end design project', 'Conducted user research', 'Translated insights into actionable design requirements', 'Designed a 20+ screen high-fidelity interactive Figma prototype']

export default function Training() {
  return (
    <Section id="training" eyebrow="04 / Training" title="Design thinking, applied end to end.">
      <motion.article className="training-card" initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <div className="training-main"><div className="training-icon"><Figma /></div><div><span className="eyebrow">Nov 2025 – Jan 2025</span><h3>Think Design Prototype</h3><p className="training-subtitle">Summer Training on Design Thinking &amp; Figma</p></div></div>
        <div className="process" aria-label="Design thinking process">{process.map((step, index) => <div key={step}><span>{index + 1}</span><strong>{step}</strong></div>)}</div>
        <div className="training-points">{points.map((point) => <p key={point}><Check size={17} />{point}</p>)}</div>
        <div className="tech-row"><span>Figma</span><span>Design Thinking</span><span>UX Research</span></div>
      </motion.article>
    </Section>
  )
}
