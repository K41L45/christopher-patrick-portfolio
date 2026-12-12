import { useState } from 'react'
import { Images, MapPin } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { CvLink, SocialLinks } from '../components/Shared'
import { portraits } from '../data/media'
import { PortfolioImage } from '../components/PortfolioImage'

export function Hero() {
  const reduced = useReducedMotion()
  const [alternate, setAlternate] = useState(false)
  const portrait = alternate && portraits.alternate.src ? portraits.alternate : portraits.primary
  return (
    <section id="home" aria-labelledby="hero-name" className="hero">
      <div className="shell hero-layout">
        <motion.div className="hero-copy" initial={reduced ? false : { opacity: 0.7, y: 12 }}
          animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <p className="availability"><span aria-hidden="true" />Open to internship opportunities in AI/ML, Computer Vision &amp; Software Engineering</p>
          <h1 id="hero-name">Christopher<br />Patrick<span className="mint">.</span></h1>
          <p className="disciplines">AI/ML <b>·</b> Computer Vision <b>·</b> iOS Development</p>
          <p className="hero-intro">I build iOS apps that turn camera input into useful feedback, from a squat cue to a food allergy alert.</p>
          <div className="hero-actions"><a className="action primary" href="#projects">Explore Projects</a><CvLink /></div>
          <SocialLinks />
        </motion.div>
        <motion.figure className="portrait-figure" initial={reduced ? false : { opacity: 0.65, y: 8 }}
          animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
          <div className="portrait-mount">
            <div className="portrait-window">
              <PortfolioImage asset={portrait} className={portrait.srcSet ? 'portrait' : 'portrait portrait-original'}
                sizes="(max-width: 700px) calc(100vw - 48px), (max-width: 1000px) 40vw, 500px"
                width={960} height={1281} loading="eager" fetchPriority="high" />
              {portrait.srcSet && <div className="focus-frame" aria-hidden="true"><i/><i/><i/><i/></div>}
            </div>
            <span className="register-mark mark-top" aria-hidden="true" />
            <span className="register-mark mark-bottom" aria-hidden="true" />
          </div>
          <figcaption className="portrait-caption"><span><MapPin size={14}/>Based in Nanjing, China</span>
            {portraits.alternate.src ? <button className="portrait-switch" aria-pressed={alternate} onClick={() => setAlternate(!alternate)}>
              <Images size={15}/>Alternate portrait
            </button> : <span className="frame-scale" aria-hidden="true"/>}
          </figcaption>
        </motion.figure>
      </div>
    </section>
  )
}
