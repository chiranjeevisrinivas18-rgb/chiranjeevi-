import { motion } from 'framer-motion'
import { ArrowUpRight, Braces, GraduationCap, Layers3, PenTool } from 'lucide-react'
import Section from './Section'

const profile = [
  { icon: GraduationCap, label: 'Education', value: 'B.Tech – Computer Science and Engineering' },
  { icon: Layers3, label: 'Focus', value: 'Full-Stack Development' },
  { icon: Braces, label: 'Primary Technologies', value: 'React.js, Node.js, Express.js, MongoDB, JavaScript' },
  { icon: PenTool, label: 'Design', value: 'Figma + Design Thinking' },
]

export default function About() {
  return (
    <Section id="about" eyebrow="01 / About" title="Engineering ideas into useful experiences.">
      <div className="about-grid">
        <motion.div className="about-copy reveal-card" initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <p className="lead">I’m a Computer Science and Engineering student with experience building full-stack web applications from responsive interfaces to secure, database-driven backends.</p>
          <p>My interests span web application development, REST APIs, authentication and authorization, responsive UI development, problem solving, and design thinking. I enjoy connecting technical structure with user-centered decisions to create experiences that are both reliable and intuitive.</p>
          <a className="text-link" href="#projects">Explore selected work <ArrowUpRight size={17} /></a>
        </motion.div>
        <div className="profile-grid">
          {profile.map(({ icon: Icon, label, value }, index) => (
            <motion.article key={label} className="profile-card" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}>
              <Icon size={20} /><span>{label}</span><strong>{value}</strong>
            </motion.article>
          ))}
        </div>
      </div>
    </Section>
  )
}
