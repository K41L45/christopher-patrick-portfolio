import { Aperture, Braces, BrainCircuit, Database, Smartphone, Wrench, GraduationCap, Mail } from 'lucide-react'
import { CvLink, Reveal, SocialLinks } from '../components/Shared'
import { profile } from '../data/profile'

const skills = [
  { title: 'Programming languages', icon: Braces, items: 'Swift, Python, Java' },
  { title: 'AI & machine learning', icon: BrainCircuit, items: 'Core ML, ST-GCN pose sequences, on-device inference' },
  { title: 'Computer vision', icon: Aperture, items: 'Apple Vision, body pose estimation, image classification' },
  { title: 'iOS development', icon: Smartphone, items: 'SwiftUI, AVFoundation, HealthKit' },
  { title: 'Backend development', icon: Database, items: 'FastAPI, Jakarta EE, Servlets, JDBC, MySQL' },
  { title: 'Tools & platforms', icon: Wrench, items: 'Xcode, Android Studio, IntelliJ IDEA, GitHub' },
]

export function Skills() {
  return (
    <section id="skills" className="section-space ruled-section" aria-labelledby="skills-heading">
      <div className="shell split-section">
        <div><h2 id="skills-heading" className="display-heading">Technical<br className="desktop-break"/> skills<span>.</span></h2></div>
        <Reveal className="skills-grid">
          {skills.map(({title, icon: Icon, items}) => <div className="skill" key={title}>
            <Icon size={22} strokeWidth={1.6}/>
            <h3>{title}</h3><p>{items}</p>
          </div>)}
        </Reveal>
      </div>
    </section>
  )
}

export function About() {
  return (
    <section id="about" className="section-space ruled-section" aria-labelledby="about-heading">
      <div className="shell split-section">
        <h2 id="about-heading" className="display-heading">About me<span>.</span></h2>
        <Reveal className="about-copy">
          <p className="about-lead">I’m interested in what happens <em>after</em> a model makes a prediction: what does the person holding the phone do next?</p>
          <p>That question connects my work in computer vision with my interest in graphic design. I’m looking for opportunities to build and test intelligent, camera-based applications.</p>
          <div className="education">
            <GraduationCap size={25}/><div><h3>Nanjing Xiaozhuang University</h3><p>Information Technology undergraduate · English-medium program</p></div>
          </div>
          <dl className="language-list"><div><dt>Mandarin</dt><dd>HSK 4</dd></div><div><dt>English</dt><dd>Working proficiency</dd></div></dl>
        </Reveal>
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-heading">
      <div className="shell contact-layout">
        <div><h2 className="display-heading" id="contact-heading">Get in touch<span>.</span></h2>
          <p>For internship opportunities in AI/ML, computer vision, or mobile engineering.</p></div>
        <div className="contact-actions"><a className="email-link" href={'mailto:' + profile.email}><Mail size={22}/>{profile.email}</a>
          <div className="contact-secondary"><SocialLinks/><CvLink/></div>
        </div>
      </div>
    </section>
  )
}
