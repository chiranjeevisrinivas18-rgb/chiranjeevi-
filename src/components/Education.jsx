import { motion } from 'framer-motion'
import { CalendarDays, MapPin } from 'lucide-react'
import Section from './Section'
import { education } from '../data'

export default function Education() {
  return (
    <Section id="education" eyebrow="07 / Education" title="Academic foundation.">
      <div className="timeline">{education.map((item, index) => <motion.article key={item.institution} className="timeline-item" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * .1 }}><span className="timeline-dot" /><div className="timeline-date">{item.date || 'Date not specified'}</div><div className="timeline-card"><div><span className="eyebrow">{index === 0 ? 'Undergraduate' : 'Schooling'}</span><h3>{item.institution}</h3><p>{item.course}</p></div>{item.score && <strong className="score">{item.score}</strong>}<div className="timeline-meta"><span><MapPin size={15} />{item.location}</span>{item.date && <span><CalendarDays size={15} />{item.date}</span>}</div></div></motion.article>)}</div>
    </Section>
  )
}
