import type { AchievementDetail } from '../types';

export const achievementsData: AchievementDetail[] = [
  {
    id: 'nasa-space-apps-2026',
    title: 'NASA Space Apps Challenge 2026 — Best Creative Solution Award',
    subtitle: 'Best Creative Solution Award & Local Nominee — ORBITAL (48-Hour Hackathon)',
    eventName: 'NASA Space Apps Challenge 2026',
    award: 'Best Creative Solution Award',
    date: 'November 14–15, 2026',
    location: 'Shivamogga, Karnataka, India',
    organization: 'JNN College of Engineering (JNNCE), Shivamogga',
    projectTitle: 'ORBITAL',
    badge: 'Best Creative Solution · Local Nominee',
    rank: 'Local Nominee',
    category: 'Space Archaeology & Interactive 3D Digital Museum',
    projectOverview: 'Built ORBITAL during the 48-hour NASA Space Apps Challenge 2026 for NASA\'s "Abandoned but not Forgotten" challenge — an interactive digital museum exploring human-made machines and scientific instruments left behind on the Moon and Mars.',
    problemStatement: 'Transforming scattered planetary mission archives, scientific data, and historical spacecraft records into an engaging, accessible interactive museum experience within 48 hours.',
    whatIBuilt: 'An interactive space archaeology web experience featuring Moon and Mars exhibition destinations, interactive 3D models via Three.js and React Three Fiber, curated storytelling, and virtual museum curator Dr. Mae Vance.',
    individualContributions: [
      'Engineered ORBITAL using React, TypeScript, Vite, Tailwind CSS, Three.js, React Three Fiber, Zustand, GSAP, and Framer Motion.',
      'Incorporated NASA planetary archives, scientific information, historical imagery, and NASA 3D resources.',
      'Presented the live interactive museum and demonstration at JNNCE, Shivamogga.'
    ],
    technologies: ['React', 'TypeScript', 'Three.js', 'React Three Fiber', 'Zustand', 'GSAP', 'Framer Motion', 'Tailwind CSS'],
    technicalChallenges: [
      'Designing and shipping an interactive 3D planetary museum and multi-chapter documentary flow within a 48-hour hackathon.',
      'Integrating NASA planetary data and 3D hardware resources while keeping UI transitions responsive.'
    ],
    solutions: [
      'Separated 3D scene rendering from documentary UI state with Zustand and React Three Fiber.',
      'Choreographed chapter transitions with GSAP and Framer Motion to guide visitors smoothly through Moon and Mars exhibits.'
    ],
    finalResults: [
      'Winner of the Best Creative Solution Award at JNN College of Engineering (JNNCE), Shivamogga.',
      'Selected as a Local Nominee from the November 14–15, 2026 48-hour international hackathon.'
    ],
    keyTakeaways: [
      'Strong visual storytelling paired with real scientific archives turns technical history into a memorable experience.',
      'Disciplined scope and modular 3D architecture enable ambitious creative builds inside 48-hour sprints.'
    ],
    eventPhotos: [
      {
        url: '/hackathons/nasa-1.jpeg',
        caption: 'Local Nominee & Best Creative Solution Award — NASA Space Apps Shivamogga (JNNCE)',
        isPlaceholder: false,
        objectPosition: '50% 25%'
      },
      {
        url: '/hackathons/nasa-2.jpeg',
        caption: 'NASA Space Apps Challenge 2026 Cohort & Mentors at JNNCE Auditorium, Shivamogga',
        isPlaceholder: false,
        objectPosition: '50% 45%'
      }
    ],
    personalPhotos: [
      {
        url: '/hackathons/nasa-1.jpeg',
        caption: 'ORBITAL — NASA Space Apps Challenge 2026 Local Nominee',
        isPlaceholder: false,
        objectPosition: '50% 25%'
      }
    ]
  },
  {
    id: 'codeneura',
    title: 'CodeNeura Inter-College Tech-a-Thon',
    subtitle: '1st Place Winner — Algorithmic Problem Solving & Execution',
    eventName: 'CodeNeura Inter-College Tech-a-Thon',
    award: '1st Place Winner',
    date: 'November 2025',
    location: 'Sagara, Karnataka, India',
    organization: 'LBS College, Sagara',
    badge: '1st Place Winner',
    rank: 'Winner',
    category: 'Competitive Programming & Algorithm Optimization',
    projectOverview: 'An intensive competitive programming and technical hackathon evaluating algorithmic problem solving, computational complexity, and coding accuracy under time constraints.',
    problemStatement: 'Solving complex algorithmic problems requiring optimal time and space complexity with strict constraints and edge-case handling.',
    whatIBuilt: 'Implemented optimized solutions for algorithmic challenges, optimizing graph traversal and memory structures to achieve correct results within time limits.',
    individualContributions: [
      'Developed optimized algorithmic implementations for core competition problems.',
      'Designed structured test cases covering edge and boundary conditions.',
      'Explained implementation logic and technical trade-offs during live code review.'
    ],
    technologies: ['Python', 'Data Structures & Algorithms', 'Optimization', 'Git'],
    technicalChallenges: [
      'Strict time limits per problem round with zero tolerance for syntax or runtime defects.',
      'Refactoring high-complexity brute-force logic into linearithmic performance.'
    ],
    solutions: [
      'Applied memoization and hash-based lookups to avoid redundant computations.',
      'Carefully analyzed constraints beforehand to select optimal data structures.'
    ],
    finalResults: [
      'Awarded 1st Place in the inter-college competition.',
      'Official certificate and trophy awarded by LBS College, Sagara.'
    ],
    keyTakeaways: [
      'Strong fundamentals in data structures are critical under time pressure.',
      'Writing test cases before submitting prevents subtle off-by-one errors.'
    ],
    eventPhotos: [
      {
        url: '/hackathons/sagara-1.jpeg',
        caption: '1st Place Trophy & Certificate of Achievement — CodeNeura, LBS College Sagara',
        isPlaceholder: false,
        objectPosition: '50% 44%'
      },
      {
        url: '/hackathons/sagara-2.jpeg',
        caption: 'Winning Team outside LBS College of Arts, Science & Commerce, Sagara',
        isPlaceholder: false,
        objectPosition: '50% 48%'
      },
      {
        url: '/hackathons/sagara-4.jpeg',
        caption: 'Team with 1st Place Trophy & Certificates — CodeNeura Tech-a-Thon',
        isPlaceholder: false,
        objectPosition: '50% 52%'
      },
      {
        url: '/hackathons/sagara-3.jpeg',
        caption: 'Dhanush D Prabhu — 1st Place Winner, CodeNeura Inter-College Tech-a-Thon',
        isPlaceholder: false,
        objectPosition: '50% 44%'
      }
    ],
    personalPhotos: [
      {
        url: '/hackathons/sagara-1.jpeg',
        caption: 'Dhanush D Prabhu — 1st Place, CodeNeura',
        isPlaceholder: false,
        objectPosition: '50% 20%'
      }
    ]
  },
  {
    id: 'national-ai-hackathon',
    title: 'National Level AI Hackathon',
    subtitle: 'Top 5 Finalist (of 100+ teams across Karnataka) — SJBIT Bengaluru',
    eventName: 'National Level AI Hackathon',
    award: 'Top 5 Finalist',
    date: '2025',
    location: 'Bengaluru, Karnataka, India',
    organization: 'SJBIT Bengaluru',
    projectTitle: 'Avana V2',
    badge: 'Top 5 Finalist',
    rank: 'Top 5 / 100+ Teams',
    category: 'Geospatial Intelligence & Multi-Agent Architecture',
    projectOverview: 'Avana V2 is an urban safety intelligence platform designed to convert public incident reports into structured insights, geospatial heatmaps, and safe route recommendations.',
    problemStatement: 'Urban safety information is scattered across disparate sources, making it hard for citizens to evaluate local risks or find safe routes.',
    whatIBuilt: 'Built and demonstrated the platform at the hackathon: a FastAPI backend with PostGIS spatial queries, multi-agent processing workflows, and a responsive React interface.',
    individualContributions: [
      'Architected the backend services using FastAPI and PostgreSQL with PostGIS.',
      'Structured the incident normalization pipeline and geospatial query handlers.',
      'Led the technical presentation and live demonstration to the judging panel.'
    ],
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'PostGIS', 'Docker', 'React', 'TypeScript'],
    technicalChallenges: [
      'Coordinating multiple processing tasks within hackathon time constraints.',
      'Optimizing spatial queries for real-time heatmap aggregation.'
    ],
    solutions: [
      'Implemented spatial indexing on geometry columns in PostgreSQL.',
      'Containerized backend services with Docker Compose for reliable local deployment.'
    ],
    finalResults: [
      'Selected among the Top 5 Finalist teams out of 100+ participating engineering teams.',
      'Demonstrated live working software to the evaluation panel.'
    ],
    keyTakeaways: [
      'Containerizing the application early eliminates deployment discrepancies during live demos.',
      'Decoupled architecture makes rapid iteration during hackathons significantly safer.'
    ],
    eventPhotos: [],
    personalPhotos: [
      {
        url: '/profile.jpg',
        caption: 'Dhanush D Prabhu — Avana V2 Project Lead',
        isPlaceholder: false
      }
    ]
  },
  {
    id: 'state-hackathon-gmit',
    title: 'State Level Hackathon — GMIT Davangere',
    subtitle: 'Runner-Up — AI-Assisted Community Support Platform',
    eventName: 'State Level Hackathon',
    award: 'Runner-Up',
    date: '2025',
    location: 'Davangere, Karnataka, India',
    organization: 'GMIT Davangere',
    projectTitle: 'Little Heartbeat',
    badge: 'Runner-Up',
    rank: 'Runner-Up',
    category: 'Real-Time Full-Stack Emergency Systems',
    projectOverview: 'Little Heartbeat is an AI-assisted community support platform featuring real-time discussion threads and query triage, delivered during a 24-hour hackathon.',
    problemStatement: 'Users seeking urgent community advice often face delays in triage and finding relevant historical support threads.',
    whatIBuilt: 'Built an end-to-end full-stack web application with React frontend, Express.js backend, and real-time database subscriptions within 24 hours.',
    individualContributions: [
      'Led team development and managed feature delivery milestones.',
      'Implemented backend API endpoints and data models.',
      'Delivered the final product presentation to judges.'
    ],
    technologies: ['React', 'Express.js', 'Supabase', 'TypeScript', 'TailwindCSS'],
    technicalChallenges: [
      'Delivering a complete, working full-stack prototype within a 24-hour sprint.',
      'Ensuring reliable real-time updates across multiple client connections.'
    ],
    solutions: [
      'Scoped features strictly to the core user journey to guarantee completion.',
      'Utilized managed real-time subscription infrastructure for reliable messaging.'
    ],
    finalResults: [
      'Awarded Runner-Up honors at GMIT Davangere.',
      'Demonstrated a fully functional live prototype during judging.'
    ],
    keyTakeaways: [
      'Ruthless feature prioritization is essential when shipping within 24 hours.',
      'Simple, dependable architectures beat overly complex ones during live evaluations.'
    ],
    eventPhotos: [
      {
        url: '/hackathons/gmit-3.jpeg',
        caption: 'Runner-Up Trophy — State Level Hackathon at GMIT Davangere',
        isPlaceholder: false,
        objectPosition: '50% 62%'
      },
      {
        url: '/hackathons/gmit-2.jpeg',
        caption: '24-Hour Engineering Sprint — Building Little Heartbeat at GMIT Davangere',
        isPlaceholder: false,
        objectPosition: '50% 52%'
      },
      {
        url: '/hackathons/gmit-1.jpeg',
        caption: 'Award Ceremony & Competition Moments — Archival Collage',
        isPlaceholder: false,
        objectPosition: '50% 50%'
      }
    ],
    eventVideo: {
      url: '/hackathons/gmit.mp4',
      poster: '/hackathons/gmit-3.jpeg',
      caption: 'GMIT Davangere — Hackathon Video Highlight'
    },
    personalPhotos: [
      {
        url: '/hackathons/gmit-3.jpeg',
        caption: 'Dhanush D Prabhu — Team Lead for Little Heartbeat',
        isPlaceholder: false,
        objectPosition: '50% 62%'
      }
    ]
  },
  {
    id: 'green-it',
    title: 'Green IT System Development Competition',
    subtitle: '1st Place Winner — Energy-Aware Compute Platform',
    eventName: 'Green IT System Development Competition',
    award: '1st Place Winner',
    date: '2025',
    location: 'Karnataka, India',
    organization: 'Collegiate Competition',
    badge: '1st Place Winner',
    rank: 'Winner',
    category: 'Distributed Telemetry & Energy State Systems',
    projectOverview: 'A technical competition focused on building systems that monitor and reduce server energy consumption during idle states.',
    problemStatement: 'Distributed servers often consume significant power while idling without visibility or automatic state tracking.',
    whatIBuilt: 'Created the initial concept and telemetry prototype for GreenOps, tracking machine lifecycle states (ACTIVE / IDLE / OFFLINE) and estimating idle power loss.',
    individualContributions: [
      'Designed the telemetry data schema and heartbeat tracking logic.',
      'Implemented the time-series aggregation queries for energy estimation.'
    ],
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'Docker'],
    technicalChallenges: [
      'Minimizing the agent footprint so monitoring does not consume excess compute.',
      'Handling intermittent network dropouts in heartbeat tracking.'
    ],
    solutions: [
      'Engineered lightweight metric collectors with low system overhead.',
      'Designed database schemas optimized for high-frequency write operations.'
    ],
    finalResults: [
      'Secured 1st Place in the Green IT System Development Competition.',
      'Laid the foundation for the open-source GreenOps project.'
    ],
    keyTakeaways: [
      'Monitoring software must be lightweight to avoid distorting the metrics it measures.',
      'Energy-aware engineering has direct real-world economic and operational benefits.'
    ],
    eventPhotos: [],
    personalPhotos: [
      {
        url: '/profile.jpg',
        caption: 'Dhanush D Prabhu — 1st Place Winner',
        isPlaceholder: false
      }
    ]
  }
];
