import { useId, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Expand, X, ZoomIn, ZoomOut } from 'lucide-react'
import type { Project } from '../data/projects'
import { floodDashboard, projectMedia, type ImageAsset } from '../data/media'
import { PortfolioImage } from './PortfolioImage'
import { Reveal } from './Shared'
import { TriondaGallery } from './TriondaGallery'

export function ScreenshotGallery({ project, dashboard = false }: { project: Project; dashboard?: boolean }) {
  const headingId = useId()
  const captionId = useId()
  const dialog = useRef<HTMLDialogElement>(null)
  const [selected, setSelected] = useState<string>()
  const [failed, setFailed] = useState<string[]>([])
  const [zoom, setZoom] = useState(false)
  const frame = useRef<HTMLDivElement>(null)
  const slots = dashboard ? [floodDashboard] : projectMedia[project.id].images
  const images = slots.filter(item => item.src && !failed.includes(item.file))
  const index = images.findIndex(item => item.file === selected)
  const image = images[index]
  const isTrionda = project.id === 'trionda'
  const chart = project.id === 'floodai' && !dashboard
  const title = dashboard ? 'Monitoring Jakarta' : chart ? 'Model evaluation' : 'Screenshots'

  function show(item: ImageAsset) {
    setSelected(item.file)
    setZoom(false)
    frame.current?.scrollTo(0, 0)
  }

  function open(item: ImageAsset) {
    show(item)
    dialog.current?.showModal()
  }

  function move(offset: number) {
    show(images[(index + offset + images.length) % images.length])
  }

  function unavailable(item: ImageAsset) {
    if (selected === item.file) dialog.current?.close()
    setFailed(current => current.includes(item.file) ? current : [...current, item.file])
  }

  if (!images.length) return null

  return (
    <section className={isTrionda ? 'case-block trionda-gallery' : dashboard ? 'case-block flood-dashboard' : 'case-block'}
      aria-label={isTrionda ? 'Trionda screenshots' : undefined}
      aria-labelledby={isTrionda ? undefined : headingId}>
      {isTrionda ? <TriondaGallery images={images} onOpen={open} onUnavailable={unavailable}/> : <>
        <h2 id={headingId}>{title}</h2>
        <Reveal className={'gallery gallery-' + project.id}>
          {images.map(item => (
            <figure className="media-card" key={item.file}>
              <div className={dashboard ? 'dashboard-crop' : 'gallery-preview'}>
                <PortfolioImage asset={item} onUnavailable={() => unavailable(item)}/>
              </div>
              <figcaption>
                <button className="media-open" aria-label={'Enlarge: ' + item.caption} onClick={() => open(item)}>
                  {item.caption}<Expand size={16} aria-hidden="true"/>
                </button>
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </>}
      <dialog className="lightbox" ref={dialog} aria-labelledby={captionId}
        onClose={() => setSelected(undefined)}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}
        onKeyDown={event => {
          if (event.key === 'Escape') {
            event.preventDefault()
            event.currentTarget.close()
            return
          }
          if (zoom && event.target === frame.current) return
          if (images.length > 1 && (event.key === 'ArrowRight' || event.key === 'ArrowLeft')) {
            event.preventDefault(); move(event.key === 'ArrowRight' ? 1 : -1)
          }
        }}>
        {image && <div className="lightbox-panel">
          <div className="lightbox-bar">
            <span>{project.name} <span className="muted">/ {index + 1} of {images.length}</span></span>
            <div className="inline-controls">
              <button className="icon-button" aria-label={zoom ? 'Fit image to screen' : 'Zoom in'} aria-pressed={zoom} onClick={() => setZoom(!zoom)}>
                {zoom ? <ZoomOut size={19}/> : <ZoomIn size={19}/>}
              </button>
              <button className="icon-button" autoFocus aria-label={chart ? 'Close chart' : 'Close screenshot'} onClick={() => dialog.current?.close()}><X size={20}/></button>
            </div>
          </div>
          <div ref={frame} className={'lightbox-frame' + (zoom ? ' zoomed' : '')} tabIndex={zoom ? 0 : undefined}
            aria-label={zoom ? 'Zoomed image, scroll to explore' : undefined}>
            {dashboard ? (
              <div className="dashboard-crop" data-zoom={zoom}>
                <PortfolioImage asset={image} loading="eager" showLoading onUnavailable={() => unavailable(image)}/>
              </div>
            ) : <PortfolioImage key={image.file} asset={image} loading="eager" showLoading onUnavailable={() => unavailable(image)}/>}
          </div>
          <div className="lightbox-bar"><p id={captionId} aria-live="polite">{image.caption}</p>
            {images.length > 1 && <div className="inline-controls">
              <button className="icon-button" aria-label="Previous screenshot" onClick={() => move(-1)}><ArrowLeft size={18}/></button>
              <button className="icon-button" aria-label="Next screenshot" onClick={() => move(1)}><ArrowRight size={18}/></button>
            </div>}
          </div>
        </div>}
      </dialog>
    </section>
  )
}
