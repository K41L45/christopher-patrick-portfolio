import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { MotionConfig } from 'motion/react'
import { Header } from './components/Header'
import { projects } from './data/projects'
import { Hero } from './sections/Hero'
import { ProjectCarousel } from './sections/ProjectCarousel'
import { About, Contact, Skills } from './sections/ProfileSections'
import { CaseStudy } from './sections/CaseStudy'

const homeTitle = 'Christopher Patrick — AI/ML, Computer Vision & iOS'
const getCase = () => projects.find(project => location.hash === '#project/' + project.id)

export default function App() {
  const [project, setProject] = useState(getCase)
  const [index, select] = useState(() => project ? projects.indexOf(project) : 0)
  const firstPage = useRef(true)

  useEffect(() => {
    const onHash = () => setProject(getCase())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useLayoutEffect(() => {
    document.title = project ? project.name + ' — Christopher Patrick' : homeTitle
    if (project) {
      select(projects.indexOf(project))
      window.scrollTo({ top: 0, behavior: 'instant' })
      document.getElementById('case-heading')?.focus({ preventScroll: true })
    } else if (location.hash) {
      const target = document.getElementById(location.hash.slice(1))
      target?.scrollIntoView({ behavior: 'instant' })
      if (!firstPage.current && target) {
        const focus = target.querySelector<HTMLElement>('[tabindex="0"], h1, h2')
        if (focus && !focus.hasAttribute('tabindex')) focus.tabIndex = -1
        focus?.focus({ preventScroll: true })
      }
    }
    firstPage.current = false
  }, [project])

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main" onClick={event => {
        event.preventDefault()
        const main = document.getElementById('main')
        main?.focus({ preventScroll: true })
        main?.scrollIntoView()
      }}>Skip to content</a>
      <Header caseStudy={Boolean(project)} />
      <main id="main" tabIndex={-1}>
        {project ? <CaseStudy key={project.id} project={project} /> : <>
          <Hero/><ProjectCarousel index={index} select={select}/><Skills/><About/><Contact/>
        </>}
      </main>
      <footer className="footer"><div className="shell flex flex-wrap items-center justify-between gap-4">
        <span>Christopher Patrick</span><a href={project ? '#project/' + project.id : '#home'}
          onClick={project ? event => {
            event.preventDefault(); document.getElementById('case-heading')?.focus({ preventScroll: true })
            window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
          } : undefined}>Back to top <ArrowUp size={15}/></a>
      </div></footer>
    </MotionConfig>
  )
}
