import type { Project } from '../data/projects'
import { projectMedia, type ImageAsset } from '../data/media'
import { PortfolioImage } from './PortfolioImage'

function Screen({ image, className }: { image: ImageAsset; className: string }) {
  return (
    <div className={'device ' + className}>
      <PortfolioImage asset={image}/>
    </div>
  )
}

// A schematic beside the real screen, not a measured overlay on the capture.
function PoseSketch() {
  return (
    <svg className="pose-sketch" viewBox="0 0 170 180" aria-hidden="true" fill="none">
      <g stroke="currentColor" strokeWidth="1" opacity=".28" strokeDasharray="3 5">
        <path d="M8 155h154M81 13v150M20 75h130" />
      </g>
      <g stroke="currentColor" strokeWidth="1.4" opacity=".28">
        <circle cx="72" cy="32" r="8"/><path d="m71 43-6 35 4 28 10 48h14m-28-76-8 33 2 43h12m-2-106 20 31 26 5" />
      </g>
      <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="100" cy="51" r="9"/><path d="m94 62-36 34 40 12-17 43h19m-6-89 16 18 31-4M58 96l20 19-14 36h12" />
      </g>
      {[[94,62],[58,96],[98,108],[81,151],[110,80],[141,76],[78,115],[64,151]].map(([cx,cy]) =>
        <circle key={cx + '-' + cy} cx={cx} cy={cy} r="3.7" fill="currentColor" stroke="#315a4a" strokeWidth="1.5" />)}
    </svg>
  )
}

export function ProjectArt({ project }: { project: Project }) {
  const { images, artwork = [] } = projectMedia[project.id]
  const [first, second] = [...new Set([...artwork, ...images])].filter(image => image.src)
  return (
    <div className={'project-art art-' + project.id}>
      <div className="art-grid" aria-hidden="true" />
      {project.id === 'floodai' && <svg className="river-sketch" viewBox="0 0 480 360" fill="none" aria-hidden="true">
        {Array.from({ length: 23 }, (_, i) => (
          <path key={i} d="M380 -60C440 100 55 40 232 171S25 260 96 430"
            transform={'translate(' + (i - 11) * 17 + ' 0)'} stroke="currentColor"
            strokeWidth={i === 11 ? 9 : 1} opacity={i === 11 ? 1 : 0.48 - Math.abs(i - 11) * 0.034}/>
        ))}
        {[[232, 171], [350, 27], [108, 315]].map(([cx, cy]) =>
          <g key={cx} transform={'translate(' + cx + ' ' + cy + ')'}>
            <circle r="23" stroke="currentColor" opacity=".55"/>
            <circle r="11" fill="#103d38" stroke="currentColor" strokeWidth="4"/>
          </g>)}
      </svg>}
      {project.id === 'fitnesscoach' && <>
        <div className="pose-diagram"><PoseSketch/><span>18 joints / 60 frames</span></div>
        {first && <Screen image={first} className="fitness-screen" />}
      </>}
      {project.id === 'eatsafe' && <>
        <div className="barcode" aria-hidden="true" />
        {first && <Screen image={first} className={second ? 'scan-screen' : 'single-screen'} />}
        {second && <Screen image={second} className="result-screen" />}
      </>}
      {project.id === 'trionda' && first && <div className="browser-frame">
        <PortfolioImage asset={first}/>
      </div>}
      {!first && <div className="art-pending"><PortfolioImage asset={images[0]}/></div>}
    </div>
  )
}
