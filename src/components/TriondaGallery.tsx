import { Expand } from 'lucide-react'
import type { Screenshot } from '../data/media'
import { PortfolioImage } from './PortfolioImage'
import { Reveal } from './Shared'

const sections = [
  { group: 'booking', title: 'Customer booking workflow' },
  { group: 'authentication', title: 'Authentication' },
  { group: undefined, title: 'Additional screenshots' },
] as const

interface Props {
  images: Screenshot[]
  onOpen: (image: Screenshot) => void
  onUnavailable: (image: Screenshot) => void
}

export function TriondaGallery({ images, onOpen, onUnavailable }: Props) {
  return sections.map(({ group, title }) => {
    const shots = images.filter(image => image.group === group)
    if (!shots.length) return null
    const booking = group === 'booking'
    const List = booking ? 'ol' : 'ul'
    const heading = 'trionda-' + (group ?? 'additional') + '-title'

    return <section key={heading} className={booking ? 'trionda-booking' : 'trionda-support'} aria-labelledby={heading}>
      <h2 id={heading}>{title}</h2>
      <Reveal>
        <List className="trionda-shots" role="list">
          {shots.map((shot, index) => <li key={shot.file}>
            <figure className="trionda-shot media-card">
              <div className="trionda-shot-frame">
                <PortfolioImage asset={shot} onUnavailable={() => onUnavailable(shot)}/>
              </div>
              <figcaption>
                <button type="button" className="trionda-shot-title media-open" aria-label={'Enlarge: ' + shot.caption}
                  onClick={() => onOpen(shot)}>
                  {booking && <span className="trionda-step" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>}
                  <span>{shot.caption}</span><Expand size={16} aria-hidden="true"/>
                </button>
                {shot.description && <p>{shot.description}</p>}
              </figcaption>
            </figure>
          </li>)}
        </List>
      </Reveal>
    </section>
  })
}
