import type { ProjectId } from './projects'

const root = '/assets/portfolio/'
const imageFormats = ['png', 'jpg', 'jpeg', 'webp', 'avif']

// A keys-only Vite glob: index filenames, not file contents. Nothing probes
// missing URLs or imports large originals into the JavaScript bundle.
const filenames = Object.keys(import.meta.glob([
  '/public/assets/portfolio/*/*.{png,jpg,jpeg,webp,avif,mp4,webm,vtt}',
  '/public/assets/portfolio/floodai/screenshots/*.png',
]))
  .map(path => path.slice(('/public' + root).length))
const present = new Set(filenames)

export interface ImageAsset {
  file: string
  caption: string
  alt: string
  src?: string
  srcSet?: string
}

function picture(file: string, caption: string, alt: string, fallback?: Pick<ImageAsset, 'src' | 'srcSet'>): ImageAsset {
  const stem = file.slice(0, file.lastIndexOf('.'))
  const chosen = [file, ...imageFormats.map(ext => stem + '.' + ext)].find(name => present.has(name))
  return { file, caption, alt, ...(chosen ? { src: root + chosen } : fallback) }
}

export const floodDashboard = picture('floodai/screenshots/deflood-dashboard.png',
  'deFlood.ai — Jakarta flood monitoring dashboard',
  'Map of Jakarta showing river gauge status, regional rainfall and temperatures, with a legend for flood alerts.')

export const portraits = {
  primary: picture('portraits/profile.jpg', 'Professional portrait', 'Portrait of Christopher Patrick', {
    src: '/media/portrait-960.webp',
    srcSet: '/media/portrait-480.webp 480w, /media/portrait-960.webp 960w',
  }),
  alternate: picture('portraits/profile-alt.jpg', 'Alternate portrait', 'Alternate portrait of Christopher Patrick'),
}

function additionalImages(project: ProjectId): ImageAsset[] {
  const stems = new Set<string>()
  for (const file of filenames) {
    const [folder, name] = file.split('/')
    if (folder !== project) continue
    const match = /^(extra-\d{2}-[a-z0-9]+(?:-[a-z0-9]+)*)\.(png|jpe?g|webp|avif)$/.exec(name)
    if (match) stems.add(match[1])
  }
  return [...stems].sort().map(stem => {
    const words = stem.slice(9).replaceAll('-', ' ')
    const caption = words[0].toUpperCase() + words.slice(1)
    return picture(project + '/' + stem + '.png', caption, caption)
  })
}

export interface DemoMedia {
  file: string
  sources: string[]
  poster: ImageAsset
  captions?: string
  optional: boolean
}

function demo(id: ProjectId, name: string, playbackMp4?: string): DemoMedia {
  const stem = 'videos/' + id + '-demo'
  const mp4 = playbackMp4 ?? stem + '.mp4'
  const sources = [mp4, stem + '.webm'].filter(file => present.has(file))
  const track = stem + '.en.vtt'
  return {
    file: mp4,
    sources: sources.map(file => root + file),
    poster: picture('thumbnails/' + id + '-demo.jpg', 'Video thumbnail', name + ' demo preview'),
    captions: present.has(track) ? root + track : undefined,
    optional: id === 'trionda' || id === 'floodai',
  }
}

type TriondaScreenGroup = 'booking' | 'authentication'

export interface Screenshot extends ImageAsset {
  group?: TriondaScreenGroup
  description?: string
}

function triondaScreen(group: TriondaScreenGroup, file: string, title: string, description: string, alt: string): Screenshot {
  return { ...picture('trionda/' + file, title, alt), group, description }
}

interface ProjectMedia {
  images: Screenshot[]
  artwork?: ImageAsset[]
  demo: DemoMedia
}

const squatAnalysis = picture('fitnesscoach/squat-analysis.png', 'Squat analysis', 'Squat form analysis in the FitnessCoach camera view')
const foodScanner = picture('eatsafe/food-scanner.png', 'Food scanner', 'Photo scanning interface in EatSafe')
const foodAnalysis = picture('eatsafe/analysis-result.png', 'Food analysis', 'EatSafe analysis result for a scanned food')

function mobileGallery(project: ProjectId, curated: ImageAsset[]) {
  const extras = additionalImages(project).filter(extra => !curated.some(image => image.file === extra.file))
  return [...curated, ...extras]
}

export const projectMedia: Record<ProjectId, ProjectMedia> = {
  fitnesscoach: {
    artwork: [squatAnalysis],
    images: mobileGallery('fitnesscoach', [
      picture('fitnesscoach/app-overview.png', 'App overview', 'FitnessCoach application overview'),
      picture('fitnesscoach/extra-01-calibration.png', 'Calibration', 'Calibration'),
      picture('fitnesscoach/pose-detection.png', 'Pose detection', 'Body landmarks on a FitnessCoach pose detection example'),
      squatAnalysis,
      picture('fitnesscoach/iphone-demo.png', 'On-device workout', 'FitnessCoach running during a workout on an iPhone'),
    ]),
    demo: demo('fitnesscoach', 'FitnessCoach'),
  },
  eatsafe: {
    artwork: [foodScanner, foodAnalysis],
    images: mobileGallery('eatsafe', [
      foodScanner,
      picture('eatsafe/barcode-scan.png', 'Barcode scan', 'EatSafe reading a product barcode'),
      foodAnalysis,
      picture('eatsafe/allergy-profile.png', 'Allergy profile', 'Personal allergy settings or profile alert in EatSafe'),
      picture('eatsafe/extra-01-nutriai-chat.png', 'NutriAI chat', 'NutriAI chat in EatSafe'),
    ]),
    demo: demo('eatsafe', 'EatSafe', 'videos/eatsafe-demo-inline.mp4'),
  },
  floodai: {
    images: [picture('floodai/status-reliability.png', 'Predicted vs. observed flood probability',
      'Jakarta flood probability calibration curves for four methods. The served model has an expected calibration error of 0.08.')],
    demo: demo('floodai', 'FloodAI'),
  },
  trionda: {
    images: [
      triondaScreen('booking', 'match-listings.png', 'Match Listings',
        'Compare opponents, kickoff times and venues to choose an open fixture.',
        'Two group-stage match cards show team flags, venue details, sale status and a Buy Now button.'),
      triondaScreen('booking', 'ticket-booking.png', 'Ticket Selection',
        'Choose a ticket category and quantity after checking availability and price.',
        'Regular and VIP tabs sit above the remaining ticket count, price per ticket and quantity selector.'),
      triondaScreen('booking', 'booking-review.png', 'Booking Review',
        'Check the fixture and total price, or adjust the ticket count before confirming.',
        'The review for Argentina versus Algeria shows the ticket category, quantity, total and Confirm Booking button.'),
      triondaScreen('booking', 'booking-confirmation.png', 'Booking Confirmation',
        'Find the booking reference and follow View My Bookings to the reservation history.',
        'A confirmation receipt shows the booking code, opponents, ticket count, total and confirmed status.'),
      triondaScreen('authentication', 'login.png', 'Login',
        'Sign in to an existing customer account.',
        'Customer sign-in form with empty email and password fields and a link to register.'),
      triondaScreen('authentication', 'registration.png', 'Registration',
        'Create a customer account for the ticket shop.',
        'Registration form asking for a full name, email address and password above Create Account.'),
      ...additionalImages('trionda'),
    ],
    demo: demo('trionda', 'Trionda'),
  },
}
