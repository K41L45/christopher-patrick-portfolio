import { BookOpen, ChevronDown, ChevronLeft, CirclePlay, Github, Plus } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { projects, type Project } from '../data/projects'
import { projectMedia } from '../data/media'
import { ProjectArt } from '../components/ProjectArt'
import { ExternalLink, Reveal, TechList } from '../components/Shared'
import { ScreenshotGallery } from '../components/ScreenshotGallery'
import { ProjectVideo } from '../components/ProjectVideo'

function FloodResults() {
  return <>
    <p>The team tested 3,090 snapshots across 1,062 days in 2019, 2020, 2021 and 2025.</p>
    <table className="flood-metrics">
      <caption>Citywide alerts at Medium risk or higher</caption>
      <thead><tr><th scope="col">Metric</th><th scope="col">Learned model</th><th scope="col">Gauge rules</th></tr></thead>
      <tbody>
        <tr><th scope="row">Recall</th><td>72%</td><td>44%</td></tr>
        <tr><th scope="row">Precision</th><td>43%</td><td>49%</td></tr>
      </tbody>
    </table>
  </>
}

export function CaseStudy({ project }: { project: Project }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  const reduced = useReducedMotion()
  const isTrionda = project.id === 'trionda'
  const isFlood = project.id === 'floodai'
  const gallery = <ScreenshotGallery project={project}/>
  return (
    <motion.article className="case-page shell" data-project={project.id} initial={reduced ? false : { opacity: 0.8 }}
      animate={{ opacity: 1 }} transition={{ duration: 0.2 }}>
      <a className="back-link" href="#projects"><ChevronLeft size={16}/>Selected projects</a>
      <div className="case-intro">
        <div><p className="category">{project.category}</p>
          <h1 className="case-title" id="case-heading" tabIndex={-1}>{project.name}<span>.</span></h1>
          <h2 className="case-headline">{project.headline}</h2><p className="case-overview">{project.overview}</p>
          <p className="role-line">{project.role}</p>
          <div className="case-links">
            <ExternalLink className="action primary" href={project.repo}><Github size={18}/>GitHub repository</ExternalLink>
            {!isTrionda && projectMedia[project.id].demo.sources.length > 0 && <button type="button"
              className="action secondary" aria-controls="demo-video" onClick={() => {
                const demo = document.getElementById('demo-video')
                demo?.querySelector<HTMLElement>('button, video')?.focus({ preventScroll: true })
                demo?.scrollIntoView({ block: 'start' })
              }}><CirclePlay size={18} aria-hidden="true"/>Watch Demo</button>}
            {project.demo && <ExternalLink className="action secondary" href={project.demo}><CirclePlay size={18}/>Live Demo</ExternalLink>}
          </div>
        </div>
        <ProjectArt project={project}/>
      </div>
      <div className="case-facts">
        <div><h2>My contribution</h2><p>{project.contribution}</p></div>
        <div><h2>Technologies</h2><TechList items={project.stack}/></div>
      </div>
      <section className="case-block case-columns" aria-label="Problem and solution">
        <div><h2>The problem</h2><p>{project.problem}</p></div>
        <div><h2>The solution</h2><p>{project.solution}</p></div>
      </section>
      {isTrionda && gallery}
      {isFlood && <ScreenshotGallery project={project} dashboard/>}
      <section className="case-block" aria-labelledby="workflow-heading">
        <h2 id="workflow-heading">{isTrionda ? 'How a booking is processed' : 'How it works'}</h2>
        <Reveal><ol className="workflow">{project.workflow.map(step => <li key={step.title}><i aria-hidden="true"/><h3>{step.title}</h3><p>{step.body}</p></li>)}</ol></Reveal>
      </section>
      {!isTrionda && !isFlood && gallery}
      <div className="case-details">
        {isFlood && gallery}
        <ProjectVideo project={project}/>
        <section className="case-block decisions" aria-labelledby="decisions-heading">
          <h2 id="decisions-heading">{isFlood ? 'Results and limitations' : 'Engineering decisions'}</h2>
          {isFlood && <FloodResults/>}
          {isTrionda ? <dl className="trionda-decisions">
            {project.decisions.map(decision => <div key={decision.title}>
              <dt>{decision.title}</dt><dd>{decision.body}</dd>
            </div>)}
          </dl> : project.decisions.map((decision, i) => <details key={decision.title} open={isFlood || i === 0}>
            <summary>{decision.title}{isFlood ? <ChevronDown size={20} aria-hidden="true"/> : <Plus size={19}/>}</summary><p>{decision.body}</p>
          </details>)}
        </section>
      </div>
      <div className="case-footer"><a className="back-link" href="#projects"><ChevronLeft size={16}/>All projects</a>
        <a className="study-link" href={'#project/' + next.id}><BookOpen size={17}/>Next: {next.name}</a></div>
    </motion.article>
  )
}
