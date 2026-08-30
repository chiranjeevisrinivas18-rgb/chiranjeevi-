import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  return <footer><div><a className="brand" href="#home"><span>SH</span><i /></a><div><strong>M Ch Srinivas Hemanth</strong><p>Computer Science &amp; Engineering Student | Full-Stack Developer</p></div></div><div className="footer-socials"><a href="https://github.com/chiranjeevisrinivas18-rgb/chiranjeevi-" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a><a href="https://www.linkedin.com/in/chiranjeevi-srinivas-hemanth" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a><a href="mailto:chiranjeevisrinivas18@gmail.com" aria-label="Email"><Mail /></a><a href="#home" aria-label="Back to top"><ArrowUp /></a></div><p className="copyright">© {new Date().getFullYear()} M Ch Srinivas Hemanth. All rights reserved.</p></footer>
}
