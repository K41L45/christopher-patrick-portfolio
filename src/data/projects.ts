export type ProjectId = 'fitnesscoach' | 'eatsafe' | 'trionda' | 'floodai'

interface Note {
  title: string
  body: string
}

export interface Project {
  id: ProjectId
  name: string
  category: string
  headline: string
  overview: string
  role: string
  stack: string[]
  repo: string
  demo?: string
  problem: string
  solution: string
  contribution: string
  workflow: Note[]
  decisions: Note[]
}

export const projects: Project[] = [
  {
    id: 'fitnesscoach',
    name: 'FitnessCoach',
    category: 'Computer vision · iOS',
    headline: 'A squat coach that sees you move.',
    overview: 'An iPhone camera tracks a squat, counts the rep, and gives a form cue while the movement is still fresh.',
    role: 'Solo iOS app · collaborative model training',
    stack: ['SwiftUI', 'Vision', 'Core ML', 'HealthKit', 'Python', 'FastAPI'],
    repo: 'https://github.com/K41L45/FitnessCoach',
    problem: 'A rep counter can tell you how many squats you finished, but not whether you cut the movement short or leaned too far forward.',
    solution: 'I paired a sequence classifier with squat-phase tracking. The app can distinguish a shallow squat or torso lean and put the cue directly on the camera view.',
    contribution: 'I built the SwiftUI app independently, including the camera pipeline, classifier integration, feedback interface, and HealthKit workout logging. The MLCoach dataset and model-training work was a separate collaboration with two other students.',
    workflow: [
      { title: 'Capture body joints', body: 'Apple Vision reads body landmarks from each camera frame. The predictor collects x, y, and confidence values for 18 joints.' },
      { title: 'Classify a movement', body: 'The predictor flips the vertical coordinate and assembles a 60-frame window for the ST-GCN classifier in Core ML. The window measures frames, not a fixed number of seconds.' },
      { title: 'Time the feedback', body: 'The camera manager combines the prediction with the current squat phase to update the rep counter and display the form cue. A completed workout can be saved to HealthKit.' },
    ],
    decisions: [
      { title: 'Why flip the pose coordinates?', body: 'Vision’s vertical axis did not match the classifier’s input convention. I applied the conversion in the predictor so the model and the camera interpreted the same pose.' },
      { title: 'Keeping the cue with its own rep', body: 'The squat phase could change while a UI update waited on the main queue. Capturing the phase before dispatch kept the feedback tied to the frame that produced it.' },
      { title: 'What runs off the device?', body: 'Pose inference runs on the phone. The separate coaching chat supports a direct model call or a Python FastAPI service that coordinates workout, nutrition, and recovery roles.' },
    ],
  },
  {
    id: 'eatsafe',
    name: 'EatSafe',
    category: 'Applied ML · iOS',
    headline: 'From food scan to allergy alert.',
    overview: 'A barcode or photo starts a check against a personal food profile, so the user knows what to look for on the label.',
    role: 'Independent iOS final project',
    stack: ['SwiftUI', 'Core ML', 'AVFoundation', 'Vision', 'HealthKit'],
    repo: 'https://github.com/K41L45/EatSafe',
    problem: 'A product name or a predicted food category does not tell someone which ingredients might conflict with their allergies or medical conditions.',
    solution: 'EatSafe combines product lookup or a photo suggestion with a personal profile. The result flags possible concerns to check against the packaging; it is not a guarantee that a food is safe.',
    contribution: 'I built the scanner, profile checks, result screen, and local fallback rules as an independent iOS final project. I tested the camera flow on a physical iPhone.',
    workflow: [
      { title: 'Read a barcode or photo', body: 'AVFoundation captures a barcode for lookup in Open Food Facts, with a local fallback for selected products. Photo input instead passes through Vision and Core ML.' },
      { title: 'Interpret the input', body: 'FoodGate screens the photo and MobileNetV2 suggests a label. A local food knowledge base maps that label to terms the application can check.' },
      { title: 'Explain the concern', body: 'The result combines known food information with the profile and optional Apple Health readings. Local rules still work when remote analysis is unavailable.' },
    ],
    decisions: [
      { title: 'Why replace VisionKit?', body: 'The VisionKit scanner reported “Not Supported” on an iPhone XS. Moving barcode capture to AVFoundation kept the scan workflow available on the device I was testing.' },
      { title: 'A photo is not an ingredient list', body: 'Everyday objects sometimes produced misleading food suggestions. I adjusted filtering and used the local knowledge base to interpret predictions. Hidden ingredients and cross-contact still require a label check.' },
    ],
  },
  {
    id: 'trionda',
    name: 'Trionda',
    category: 'Full-stack · Web',
    headline: 'One booking, one transaction.',
    overview: 'A ticket booking simulation for the 2026 FIFA World Cup. Fans browse fixtures and reserve tickets, while administrators manage matches and ticket sales.',
    role: 'Solo developer · Academic project',
    stack: ['Jakarta EE', 'Java', 'MySQL', 'Servlets', 'JSP/JSTL', 'JDBC', 'Bootstrap'],
    repo: 'https://github.com/K41L45/Trionda_J2EE',
    demo: 'https://triondaj2ee-production.up.railway.app/trionda/',
    problem: 'Customers need to see which matches are on sale and keep a booking history. Administrators need to change that same inventory without leaving a booking half-finished.',
    solution: 'I built a simulated ticket shop with customer accounts, fixtures, bookings, and booking history. The admin view manages matches, opens or closes sales, and shows tickets sold.',
    contribution: 'I built Trionda independently for my J2EE and Software Design Patterns courses. My work covered the customer and admin interfaces, Jakarta servlets, JDBC data access, and MySQL storage.',
    workflow: [
      { title: 'Select a fixture', body: 'Customers browse match listings in JSP/JSTL views styled with Bootstrap. The administration flow controls which fixtures are available for booking.' },
      { title: 'Handle the request', body: 'Jakarta servlets handle requests on Tomcat. A facade keeps the booking operation separate from the page rendering and the individual data-access objects.' },
      { title: 'Commit the booking', body: 'The booking data-access objects share one JDBC connection, allowing the related MySQL changes to commit or roll back together.' },
    ],
    decisions: [
      { title: 'One connection per booking', body: 'Opening a connection in each data-access object (DAO) would split a booking across transactions. I added DAO constructors that accept the same JDBC connection, so related changes commit or roll back together.' },
      { title: 'Separate coordination from queries', body: 'I used a Facade to coordinate the booking and DAOs to execute individual queries. The project also uses Singleton, Template Method, Factory Method, Strategy, Observer, and Decorator.' },
    ],
  },
  {
    id: 'floodai',
    name: 'FloodAI',
    category: 'Applied ML · Team project',
    headline: 'Reading Jakarta’s flood risk.',
    overview: 'Jakarta residents can check today’s flood risk, explore river gauges on a map and plan routes around flood-prone areas.',
    role: 'Team project · Model training',
    stack: ['Python', 'XGBoost', 'React', 'FastAPI', 'Leaflet', 'Supabase'],
    repo: 'https://github.com/h4kua/FloodAI',
    demo: 'https://deflood.vercel.app/',
    problem: 'A single river gauge tells residents little about flooding elsewhere in Jakarta. Rainfall, river levels and local flood history each tell part of the story.',
    solution: 'The team built deFlood.ai to combine these signals into a citywide risk level. Residents can also review past conditions and submit local flood reports.',
    contribution: 'I helped train models using several of the project’s datasets. The wider team built the forecasting system and web application.',
    workflow: [
      { title: 'Estimate district risk', body: 'The training pipeline pairs NASA IMERG satellite rainfall and seasonal features with BPBD flood records. XGBoost estimates daily flood probability for 42 districts.' },
      { title: 'Combine local signals', body: 'A second XGBoost model combines district estimates with readings from 14 river gauges, rainfall and time of day. Severe BMKG weather warnings can raise the citywide risk level.' },
      { title: 'Publish the status', body: 'FastAPI serves the current assessment to a React dashboard with a Leaflet map. Supabase stores the decision history.' },
    ],
    decisions: [
      { title: 'What do the results mean?', body: 'The model flagged a larger share of flood snapshots than gauge rules alone. The trade-off was more false alarms. Only 43% of the model’s alerts coincided with recorded flooding.' },
      { title: 'Limitations', body: 'The team trained the models on earlier years, but included test years when calibrating daily probabilities. This overlap limits how well the results predict future performance. Citywide risk also cannot tell residents whether a specific street is passable.' },
    ],
  },
]
