import { useEffect, useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { navItems } from '../data'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <a className="brand" href="#home" aria-label="Go to home"><span>SH</span><i /></a>
      <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
        <a href="#home" onClick={() => setOpen(false)}>Home</a>
        {navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setOpen(false)}>{item}</a>)}
      </nav>
      <a className="nav-resume" href="/M-Ch-Srinivas-Hemanth-Resume.pdf" download><Download size={16} /> Resume</a>
      <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Close navigation' : 'Open navigation'}>
        {open ? <X /> : <Menu />}
      </button>
    </header>
  )
}
