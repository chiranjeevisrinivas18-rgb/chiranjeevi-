import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Section from './Section'
import { achievements } from '../data'

function AchievementCard({ item, index }) {
  const [count, setCount] = useState(0)
  const cardRef = useRef(null)
  const reducedMotion = useReducedMotion()
  useEffect(() => {
    const node = cardRef.current
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      if (reducedMotion) { setCount(item.value); observer.disconnect(); return }
      const started = performance.now()
      const tick = (now) => {
        const progress = Math.min((now - started) / 900, 1)
        setCount(Math.floor(item.value * (1 - Math.pow(1 - progress, 3))))
        if (progress < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick); observer.disconnect()
    }, { threshold: .5 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [item.value, reducedMotion])
  const Icon = item.icon
  return <motion.article ref={cardRef} className="achievement-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .08 }}><Icon /><strong>{item.prefix}{count}{item.suffix}</strong><h3>{item.label}</h3><p>{item.text}</p></motion.article>
}

export default function Achievements() {
  return <Section id="achievements" eyebrow="06 / Achievements" title="Consistency measured in outcomes."><div className="achievement-grid">{achievements.map((item, index) => <AchievementCard key={item.label} item={item} index={index} />)}</div></Section>
}
