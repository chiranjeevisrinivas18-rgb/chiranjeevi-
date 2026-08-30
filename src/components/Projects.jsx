import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, CalendarDays, Github, X } from 'lucide-react'
import Section from './Section'
import { projects } from '../data'

function ProjectCard({ project, onOpen, index }) {
  const Icon = project.icon
  return (
    <motion.article className={`project-card ${project.featured ? 'featured' : ''}`} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}>
      <div className="project-top"><div className="project-icon"><Icon /></div>{project.featured && <span className="featured-label">Featured build</span>}<span className="project-index">0{index + 1}</span></div>
      <p className="project-date"><CalendarDays size={15} /> {project.date}</p>
      <h3>{project.name}</h3><p>{project.description}</p>
      {project.metrics && <div className="project-metrics">{project.metrics.map((metric) => <strong key={metric}>{metric}</strong>)}</div>}
      <div className="tech-row">{project.stack.slice(0, 5).map((tech) => <span key={tech}>{tech}</span>)}</div>
      <div className="project-actions">
        <button className="text-link" onClick={() => onOpen(project)}>View details <ArrowUpRight size={17} /></button>
        <a href="https://github.com/chiranjeevisrinivas18-rgb/chiranjeevi-" target="_blank" rel="noreferrer" aria-label={`Open GitHub profile for ${project.name}`}><Github size={18} /> GitHub profile</a>
      </div>
    </motion.article>
  )
}

function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null)
  useEffect(() => {
    const handleKey = (event) => event.key === 'Escape' && onClose()
    document.body.classList.add('modal-open')
    window.addEventListener('keydown', handleKey)
    closeRef.current?.focus()
    return () => { document.body.classList.remove('modal-open'); window.removeEventListener('keydown', handleKey) }
  }, [onClose])
  const Icon = project.icon
  return (
    <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={onClose}>
      <motion.div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" initial={{ opacity: 0, y: 30, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.98 }} onMouseDown={(event) => event.stopPropagation()}>
        <button ref={closeRef} className="modal-close" onClick={onClose} aria-label="Close project details"><X /></button>
        <div className="project-icon"><Icon /></div><span className="eyebrow">Project case study</span>
        <h2 id="modal-title">{project.name}</h2><p className="project-date"><CalendarDays size={15} /> {project.date}</p>
        <p className="modal-description">{project.description}</p>
        <div className="modal-grid"><div><h3>Key features</h3><ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></div><div><h3>Technology stack</h3><div className="tech-row">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div></div></div>
        <a className="button secondary" href="https://github.com/chiranjeevisrinivas18-rgb/chiranjeevi-" target="_blank" rel="noreferrer"><Github size={18} /> Visit GitHub profile</a>
        <p className="link-note">A project-specific repository or live demo URL was not provided.</p>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState(null)
  return (
    <Section id="projects" eyebrow="03 / Selected Work" title="Full-stack projects built around real workflows." intro="Applications covering productivity, learning, healthcare, secure access, payments, and role-specific experiences." className="projects-section">
      <div className="projects-grid">{projects.map((project, index) => <ProjectCard key={project.name} project={project} index={index} onOpen={setSelected} />)}</div>
      <AnimatePresence>{selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
    </Section>
  )
}
