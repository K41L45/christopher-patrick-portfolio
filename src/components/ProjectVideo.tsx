import { useEffect, useRef, useState } from 'react'
import { Film, Play, RotateCcw } from 'lucide-react'
import { projectMedia } from '../data/media'
import type { Project } from '../data/projects'
import { PortfolioImage } from './PortfolioImage'

export function ProjectVideo({ project }: { project: Project }) {
  const { demo, images } = projectMedia[project.id]
  const [started, setStarted] = useState(false)
  const [sourceIndex, setSourceIndex] = useState(0)
  const [ready, setReady] = useState(false)
  const [posterFailed, setPosterFailed] = useState(false)
  const player = useRef<HTMLVideoElement>(null)
  const retry = useRef<HTMLButtonElement>(null)
  const source = demo.sources[sourceIndex]
  const preview = demo.poster.src ? demo.poster : images.find(image => image.src)
  const poster = !posterFailed && preview?.src
  const title = project.name + ' demo'

  useEffect(() => {
    if (started) (player.current ?? retry.current)?.focus({ preventScroll: true })
  }, [started, sourceIndex])

  if (!demo.sources.length) return null

  return <section id="demo-video" className="case-block film-section" aria-labelledby="film-title">
    <h2 id="film-title">Demo video</h2>
    <div className={'film-stage ' + (project.id === 'trionda' ? 'film-desktop' : 'film-phone')}>
      {!started ? <button type="button" className="film-cover" aria-label={'Play ' + title} onClick={() => setStarted(true)}>
        {poster && preview && <PortfolioImage asset={preview} onUnavailable={() => setPosterFailed(true)}/>}
        <span className="play-label"><Play size={19} fill="currentColor" aria-hidden="true"/>Play demo</span>
      </button> : source ? <>
        <video ref={player} key={source} src={source} controls playsInline autoPlay preload="metadata"
          poster={poster || undefined} aria-label={title} tabIndex={0}
          onCanPlay={() => setReady(true)}
          onError={() => { setReady(false); setSourceIndex(i => i + 1) }}>
          {demo.captions && <track src={demo.captions} kind="captions" srcLang="en" label="English"/>}
        </video>
        {!ready && <span className="film-loading" role="status">Loading recording…</span>}
      </> : <div className="film-error" role="status">
        <Film size={27} aria-hidden="true"/><strong>This recording could not be played.</strong>
        <button type="button" ref={retry} className="action secondary" onClick={() => { setReady(false); setSourceIndex(0) }}><RotateCcw size={15}/>Retry playback</button>
      </div>}
    </div>
  </section>
}
