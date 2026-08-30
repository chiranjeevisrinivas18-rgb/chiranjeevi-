import { motion } from 'framer-motion'
import { Award, CalendarDays } from 'lucide-react'
import Section from './Section'
import { certifications } from '../data'

export default function Certifications() {
  return (
    <Section id="certifications" eyebrow="05 / Certifications" title="Validated foundations. Continued momentum.">
      <div className="cert-grid">{certifications.map((certificate, index) => <motion.article className="cert-card" key={certificate.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .08 }}><span className="cert-number">0{index + 1}</span><Award /><h3>{certificate.title}</h3><p>{certificate.issuer}</p><span className="project-date"><CalendarDays size={15} />{certificate.date}</span><small>Certificate URL not provided</small></motion.article>)}</div>
    </Section>
  )
}
