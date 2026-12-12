import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { Download, Github, Linkedin } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { profile } from '../data/profile'

export function ExternalLink(props: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a {...props} target="_blank" rel="noopener noreferrer" />
}

export function SocialLinks() {
  return (
    <div className="social-links">
      <ExternalLink href={profile.github}><Github size={17} />GitHub</ExternalLink>
      <ExternalLink href={profile.linkedin}><Linkedin size={17} />LinkedIn</ExternalLink>
    </div>
  )
}

export function CvLink() {
  return <a className="action secondary" href={profile.cv} download><Download size={17} />Download CV</a>
}

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion()
  return (
    <motion.div className={className} initial={reduced ? false : { y: 14 }}
      whileInView={{ y: 0 }} viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.42, ease: 'easeOut' }}>
      {children}
    </motion.div>
  )
}

export function TechList({ items }: { items: string[] }) {
  return <ul className="tech-list" aria-label="Technologies">{items.map(item => <li key={item}>{item}</li>)}</ul>
}
