import { motion } from 'framer-motion'
import Section from './Section'
import { skills } from '../data'

export default function Skills() {
  return (
    <Section id="skills" eyebrow="02 / Capabilities" title="A practical full-stack toolkit." intro="Technologies and working habits used to shape modern, responsive applications.">
      <div className="skills-grid">
        {skills.map(({ title, icon: Icon, items }, index) => (
          <motion.article className="skill-card" key={title} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }}>
            <div className="card-icon"><Icon size={22} /></div><h3>{title}</h3>
            <div className="skill-list">{items.map((item) => <span key={item}>{item}</span>)}</div>
          </motion.article>
        ))}
      </div>
    </Section>
  )
}
