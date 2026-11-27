import type { Experience } from '../types/experience'

// User-supplied facts. Asset slots describe evidence still to be provided.
export const experiences: Experience[] = [
  {
    slug: 'cultural-committee',
    role: 'Cultural Committee — Promotion Team Member',
    organization: 'Atria Institute of Technology',
    category: 'Campus involvement',
    period: 'October 2024 – February 2025',
    summary: 'Supporting the people and outreach behind Vigyanrang, the college’s cultural event.',
    responsibilities: [
      'Participated in promotional activities for the college’s Vigyanrang cultural event.',
      'Supported outreach to other educational institutions, including REVA and Nagarjuna.',
    ],
    capabilities: ['Event promotion', 'Institutional outreach', 'Team participation'],
    related: [{ name: 'Vigyanrang', description: 'College cultural event supported through promotional activities and institutional outreach.' }],
    photographs: [{ kind: 'image', label: 'Vigyanrang outreach photograph', src: '/images/experience/cultural-committee/outreach.jpg', alt: 'Ganesh participating in promotional outreach for Vigyanrang', description: 'A supporting photograph of the promotional activities has not been provided.' }],
    documents: [{ kind: 'pdf', label: 'Vigyanrang supporting document', src: '/documents/experience/cultural-committee/event-record.pdf', description: 'A supporting event record has not been provided.' }],
  },
  {
    slug: 'cia-club-robotics',
    role: 'Robotics Exploration — CIA Club',
    organization: 'Atria University',
    category: 'Robotics exploration',
    period: 'Started during the fourth semester',
    periodNote: 'Calendar dates and an end date have not been supplied.',
    summary: 'An introduction to robotics, automation, and the practical work of developing hardware.',
    responsibilities: [
      'Began exploring robotics, automation, and practical hardware development through the CIA Club.',
      'Built a foundation for later Robo-Soccer, Robo-Sumo, and engineering projects.',
    ],
    capabilities: ['Robotics exploration', 'Automation', 'Practical hardware development'],
    related: [
      { name: 'Later Robo-Soccer work', description: 'The club experience helped establish a foundation for subsequent Robo-Soccer projects, to be documented separately.' },
      { name: 'Later Robo-Sumo work', description: 'The exploration also provided a starting point for later Robo-Sumo and other engineering projects.' },
    ],
    photographs: [{ kind: 'image', label: 'CIA Club robotics photograph', src: '/images/experience/cia-club-robotics/robotics.jpg', alt: 'Robotics exploration through the CIA Club at Atria University', description: 'A photograph documenting the club exploration has not been provided.' }],
    documents: [{ kind: 'pdf', label: 'CIA Club supporting document', src: '/documents/experience/cia-club-robotics/club-record.pdf', description: 'A supporting club record has not been provided.' }],
  },
  {
    slug: 'ieee-ras',
    role: 'Design Lead / Design Coordinator and Treasurer',
    organization: 'IEEE RAS, Atria Institute of Technology',
    category: 'Student leadership',
    period: 'Starting month requires confirmation',
    periodNote: 'The exact starting month and total duration are awaiting confirmation.',
    summary: 'Connecting design, event organization, and budget responsibilities while supporting the revival of IEEE Robotics and Automation Society activities at the college.',
    responsibilities: [
      'Coordinated design and event branding.',
      'Handled budget-related responsibilities as Treasurer.',
      'Contributed to technical event organization and robotics activities.',
      'Supported the revival of college Robotics and Automation Society activities.',
      'Contributed to organizing EDITH 1.0.',
    ],
    capabilities: ['Design coordination', 'Event branding', 'Budget responsibilities', 'Technical event organization', 'Robotics activities'],
    related: [{ name: 'EDITH 1.0', description: 'Contributed to organizing the event, with reported participation of 180+ students.', note: 'User-reported participation; supporting attendance evidence has not been provided.' }],
    photographs: [{ kind: 'image', label: 'EDITH 1.0 event photograph', src: '/images/experience/ieee-ras/edith-1-event.jpg', alt: 'EDITH 1.0 event organized with contributions from Ganesh', description: 'A supporting EDITH 1.0 photograph has not been provided.' }],
    documents: [{ kind: 'pdf', label: 'EDITH 1.0 supporting document', src: '/documents/experience/ieee-ras/edith-1-record.pdf', description: 'An event record or attendance document has not been provided.' }],
  },
  {
    slug: 'beyonders-studio',
    role: 'Research Design Intern',
    organization: 'Beyonders Studio',
    category: 'Internship',
    period: 'July 2026 – October 2026',
    summary: 'Exploring hardware-oriented product design through CAD, 3D modeling, prototyping, and design refinement.',
    responsibilities: [
      'Worked on hardware-oriented product design.',
      'Used CAD and 3D modeling in the design process.',
      'Contributed to ESP32-S3 Desk Buddy design.',
      'Worked on Robo-Soccer component design.',
      'Participated in prototyping and design refinement.',
    ],
    capabilities: ['CAD', '3D modeling', 'ESP32-S3 product design', 'Hardware prototyping', 'Design refinement'],
    related: [
      { name: 'ESP32-S3 Desk Buddy design', description: 'Hardware-oriented product design undertaken as part of the Beyonders Studio internship.' },
      { name: 'Robo-Soccer component design', description: 'Component design carried out within the internship context. Personal Robo-Soccer projects remain distinct and will be documented separately.' },
    ],
    photographs: [{ kind: 'image', label: 'Internship design or prototype photograph', src: '/images/experience/beyonders-studio/prototype.jpg', alt: 'Hardware design or prototype from the Beyonders Studio internship', description: 'An approved design or prototype photograph has not been provided.' }],
    documents: [{ kind: 'pdf', label: 'Internship offer letter', src: '/documents/experience/beyonders-studio/offer-letter.pdf', description: 'An internship offer letter has not been provided. An offer letter documents an offer; it is not an internship completion certificate.' }],
  },
]

export const findExperience = (slug: string | undefined) => experiences.find(experience => experience.slug === slug)
