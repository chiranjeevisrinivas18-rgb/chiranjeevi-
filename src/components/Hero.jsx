import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Download, Github, Linkedin, Mail, Phone } from 'lucide-react'

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/chiranjeevisrinivas18-rgb/chiranjeevi-', icon: Github },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/chiranjeevi-srinivas-hemanth', icon: Linkedin },
  { label: 'Email', href: 'mailto:chiranjeevisrinivas18@gmail.com', icon: Mail },
  { label: 'Phone', href: 'tel:+918309611608', icon: Phone },
]

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-grid" aria-hidden="true" />
      <motion.div className="hero-copy" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
        <div className="availability"><span /> Open to opportunities</div>
        <p className="hero-kicker">Hello, I’m</p>
        <h1>M Ch Srinivas<br /><em>Hemanth.</em></h1>
        <h2>Computer Science &amp; Engineering Student <span>/</span> Full-Stack Developer</h2>
        <p className="hero-summary">Building scalable, responsive and user-focused web applications with modern full-stack technologies.</p>
        <div className="hero-actions">
          <a className="button primary" href="#projects">View My Projects <ArrowDownRight size={18} /></a>
          <a className="button secondary" href="/M-Ch-Srinivas-Hemanth-Resume.pdf" download><Download size={18} /> Download Resume</a>
          <a className="text-link" href="#contact">Contact Me <ArrowUpRight size={17} /></a>
        </div>
        <div className="social-row">
          {socialLinks.map(({ label, href, icon: Icon }) => <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" aria-label={label}><Icon size={18} /><span>{label}</span></a>)}
        </div>
      </motion.div>
      <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }} aria-hidden="true">
        <div className="orbit orbit-one" /><div className="orbit orbit-two" />
        <div className="code-window">
          <div className="window-bar"><span /><span /><span /><b>developer.js</b></div>
          <pre><code><i>const</i> developer = {'{'}{`\n`}  name: <strong>'Srinivas Hemanth'</strong>,{`\n`}  focus: <strong>'Full-Stack'</strong>,{`\n`}  stack: [<strong>'React'</strong>, <strong>'Node'</strong>, <strong>'MongoDB'</strong>],{`\n`}  mindset: <strong>'build · learn · improve'</strong>{`\n`}{'}'}</code></pre>
          <div className="code-status"><span /> System ready</div>
        </div>
        <div className="float-tag tag-one">REST APIs</div><div className="float-tag tag-two">UI / UX</div><div className="float-tag tag-three">MERN</div>
      </motion.div>
      <a className="scroll-cue" href="#about"><span>Scroll to explore</span><ArrowDownRight size={17} /></a>
    </section>
  )
}
