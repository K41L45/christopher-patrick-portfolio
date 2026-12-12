import { useEffect, useRef, useState } from 'react'
import { Mail, Menu, X } from 'lucide-react'
import { motion } from 'motion/react'

const sections = ['projects', 'skills', 'about', 'contact'] as const

export function Header({ caseStudy }: { caseStudy: boolean }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const header = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (caseStudy) {
      setActive('projects')
      return
    }
    const update = () => {
      const line = (header.current?.offsetHeight ?? 72) + window.innerHeight * 0.25
      const current = sections.filter(id => {
        const section = document.getElementById(id)
        return section && section.getBoundingClientRect().top <= line
      }).at(-1)
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3
      setActive(atEnd ? 'contact' : current ?? '')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [caseStudy])

  useEffect(() => {
    if (!open) return
    const close = () => setOpen(false)
    const outside = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) close()
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { close(); toggle.current?.focus() }
    }
    const desktop = window.matchMedia('(min-width: 701px)')
    desktop.addEventListener('change', close)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', escape)
    window.addEventListener('hashchange', close)
    return () => {
      desktop.removeEventListener('change', close)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', escape)
      window.removeEventListener('hashchange', close)
    }
  }, [open])

  return (
    <header ref={header} className="masthead">
      <div className="shell header-row">
        <a className="brand" href="#home" onClick={() => setOpen(false)} aria-label="Christopher Patrick, home">
          <img src="/favicon.svg" alt="" width="38" height="38" />
          <span>Christopher Patrick</span>
        </a>
        <button className="icon-button menu-toggle" ref={toggle} aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open} aria-controls="primary-nav" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="primary-nav" className={open ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          {sections.map(id => (
            <a key={id} href={'#' + id} onClick={() => setOpen(false)}
              className={id === 'contact' ? 'contact-link' : 'nav-link'} aria-current={active === id ? 'location' : undefined}>
              {id === 'contact' && <Mail size={15} />}{id[0].toUpperCase() + id.slice(1)}
              {active === id && id !== 'contact' && <motion.span className="nav-marker" layoutId="active-section" />}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
