import { useRef } from 'react'
import type { KeyboardEvent } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Focus, Github, ScanBarcode, Ticket, Waves } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { projects } from '../data/projects'
import { ExternalLink, Reveal, TechList } from '../components/Shared'
import { ProjectArt } from '../components/ProjectArt'

const icons = { fitnesscoach: Focus, eatsafe: ScanBarcode, trionda: Ticket, floodai: Waves }

export function ProjectCarousel({ index, select }: { index: number; select: (index: number) => void }) {
  const reduced = useReducedMotion()
  const dragged = useRef(false)
  const region = useRef<HTMLDivElement>(null)

  function move(next: number) {
    if (next < 0 || next >= projects.length || next === index) return
    if (document.activeElement?.closest('.project-slide')) region.current?.focus({ preventScroll: true })
    select(next)
  }

  function handleKeys(event: KeyboardEvent) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    const targets: Record<string, number> = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: projects.length - 1 }
    if (event.key in targets) { event.preventDefault(); move(targets[event.key]) }
  }

  return (
    <section className="work-section section-space" id="projects" aria-labelledby="projects-title">
      <div className="shell">
        <div className="carousel" ref={region} role="region" aria-roledescription="carousel" aria-labelledby="projects-title"
          tabIndex={0} onKeyDown={handleKeys}>
          <div className="section-head">
            <h2 id="projects-title" className="display-heading">Selected projects<span>.</span></h2>
            <div className="carousel-controls">
              <span className="counter" aria-hidden="true">{String(index + 1).padStart(2, '0')} <span>/</span> {String(projects.length).padStart(2, '0')}</span>
              <button className="icon-button" aria-label="Previous project" aria-disabled={index === 0} onClick={() => move(index - 1)}><ArrowLeft size={19}/></button>
              <button className="icon-button" aria-label="Next project" aria-disabled={index === projects.length - 1} onClick={() => move(index + 1)}><ArrowRight size={19}/></button>
            </div>
          </div>
          <Reveal>
            <div className="slide-window">
              <motion.div className="drag-surface" drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={reduced ? 0 : 0.13}
                dragMomentum={false} onPointerDownCapture={() => { dragged.current = false }}
                onDragStart={() => { dragged.current = true }}
                onClickCapture={event => { if (dragged.current && event.detail > 0) { event.preventDefault(); event.stopPropagation() } }}
                onDragEnd={(_, info) => {
                  if (Math.abs(info.offset.x) >= 40 || (Math.abs(info.offset.x) > 12 && Math.abs(info.velocity.x) > 380)) {
                    move(index + (info.offset.x < 0 ? 1 : -1))
                  }
                }}>
                <motion.div className="slide-track" animate={{ x: '-' + index * 100 + '%' }} initial={false}
                  transition={reduced ? { duration: 0 } : { type: 'tween', duration: 0.44, ease: [0.22, 1, 0.36, 1] }}>
                  {projects.map((project, i) => {
                    const Icon = icons[project.id]
                    return <div key={project.id} className="project-slide" role="group" aria-roledescription="slide"
                      aria-label={(i + 1) + ' of ' + projects.length + ': ' + project.name} inert={i !== index}>
                      <ProjectArt project={project} />
                      <div className="slide-copy">
                        <p className="category"><Icon size={16}/>{project.category}</p>
                        <h3>{project.name}</h3>
                        <p className="slide-summary">{project.overview}</p>
                        <TechList items={project.stack.slice(0, 3)}/>
                        <div className="slide-actions">
                          <a className="study-link" draggable="false" href={'#project/' + project.id} aria-label={'Read ' + project.name + ' case study'}>
                            <BookOpen size={17}/>Read case study
                          </a>
                          {project.id === 'floodai' && <ExternalLink className="icon-button" href={project.repo} aria-label="FloodAI on GitHub" title="GitHub">
                            <Github size={18}/>
                          </ExternalLink>}
                        </div>
                      </div>
                    </div>
                  })}
                </motion.div>
              </motion.div>
            </div>
          </Reveal>
          <div className="project-choices" aria-label="Choose a project" role="group">
            {projects.map((project, i) => <button key={project.id} aria-pressed={i === index} onClick={() => move(i)}>
              {i === index && <motion.span className="choice-line" layoutId="selected-project" />}
              {project.name}
            </button>)}
          </div>
          <p className="sr-only" aria-live="polite" aria-atomic="true">{projects[index].name}, project {index + 1} of {projects.length}</p>
        </div>
      </div>
    </section>
  )
}
