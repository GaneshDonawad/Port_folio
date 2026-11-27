import type { Milestone } from '../types/learning'
import { projects } from './projects'

function evidence(slug: string): Milestone['evidence'] {
  return [
    { kind: 'image', src: `/images/achievements/${slug}/photo.webp`, label: 'Supporting photograph' },
    { kind: 'pdf', src: `/documents/achievements/${slug}/record.pdf`, label: 'Supporting record' },
  ]
}

export const milestones: Milestone[] = [
  { slug: 'robo-soccer-first-prize', title: 'Robo-Soccer First Prize', category: 'Award', areas: ['Robotics', 'Leadership & awards'], context: 'Atria Institute of Technology', outcome: 'First prize — owner-reported', summary: 'A first-prize Robo-Soccer result at Atria Institute of Technology.', details: ['The owner reports a first prize in Robo-Soccer at Atria Institute of Technology.', 'The competition date, team composition, score, and supporting award record have not been supplied.'], related: [], evidence: evidence('robo-soccer-first-prize') },
  ...['Tumakuru', 'Mangaluru', 'Coimbatore', 'Presidency University'].map(context => {
    const slug = `robo-soccer-${context.toLowerCase().replaceAll(' ', '-')}`
    return { slug, title: `Robo-Soccer — ${context}`, category: 'Participation' as const, areas: ['Robotics' as const], context, outcome: 'Participation', summary: `Robo-Soccer participation recorded at ${context}.`, details: [`The supplied record identifies Robo-Soccer participation at ${context}.`, 'No competition date or prize is specified for this entry.'], related: [], evidence: evidence(slug) }
  }),
  ...['Coimbatore', 'Presidency University'].map(context => {
    const slug = `robo-sumo-${context.toLowerCase().replaceAll(' ', '-')}`
    return { slug, title: `Robo-Sumo — ${context}`, category: 'Participation' as const, areas: ['Robotics' as const], context, outcome: 'Participation', summary: `Robo-Sumo participation recorded at ${context}.`, details: [`The supplied record identifies Robo-Sumo participation at ${context}.`, 'No competition date, rank, or prize has been supplied.'], related: [], evidence: evidence(slug) }
  }),
  { slug: 'cia-robotics-club', title: 'CIA Robotics Club Participation', category: 'Participation', areas: ['Robotics'], context: 'Atria University', dateLabel: 'Started during the fourth semester', outcome: 'Club exploration', summary: 'Exploring robotics, automation, and practical hardware through the CIA Club.', details: ['The club experience started during the fourth semester and helped establish a foundation for later Robo-Soccer, Robo-Sumo, and engineering projects.', 'Calendar dates and an end date have not been supplied.'], related: [{ label: 'Read the CIA Club experience', to: '/experience/cia-club-robotics' }], evidence: evidence('cia-robotics-club') },
  { slug: 'ieee-ras-leadership', title: 'IEEE Robotics and Automation Society', category: 'Leadership', areas: ['Robotics', 'Leadership & awards'], context: 'IEEE RAS, Atria Institute of Technology', dateLabel: 'Starting month requires confirmation', outcome: 'Design Lead / Design Coordinator and Treasurer', summary: 'Design coordination, branding, budget responsibilities, and support for reviving college RAS activities.', details: ['Responsibilities include design coordination, event branding, budget-related work, technical event organization, and robotics activities.', 'The starting month and total duration remain unconfirmed. An ongoing membership or role is not inferred.'], related: [{ label: 'Read the IEEE RAS experience', to: '/experience/ieee-ras' }, { label: 'EDITH 1.0', to: '/achievements/edith-1' }], evidence: evidence('ieee-ras-leadership') },
  { slug: 'ieee-student-membership', title: 'IEEE Student Membership', category: 'Membership', areas: ['Leadership & awards'], context: 'IEEE', outcome: 'Student membership — owner-reported', summary: 'IEEE student membership included in the owner’s supplied record.', details: ['IEEE student membership is listed by the owner.', 'Membership number, effective dates, renewal status, and a membership document have not been supplied. Current active status is not asserted.'], related: [], evidence: evidence('ieee-student-membership') },
  { slug: 'edith-1', title: 'EDITH 1.0', category: 'Event', areas: ['Robotics', 'Leadership & awards'], context: 'IEEE RAS, Atria Institute of Technology', outcome: 'Organizing contribution', summary: 'Contributed to organizing EDITH 1.0, with owner-reported participation of 180+ students.', details: ['Contributed to organizing EDITH 1.0 as described in the IEEE RAS experience.', 'Participation of 180+ students is owner-reported; attendance evidence has not been provided.', 'The exact event date is not supplied.'], related: [{ label: 'Read the IEEE RAS experience', to: '/experience/ieee-ras' }], evidence: evidence('edith-1') },
  { slug: 'vigyanrang-2-robo-soccer', title: 'Vigyanrang 2.0 Robo-Soccer Event', category: 'Event', areas: ['Robotics'], context: 'Vigyanrang 2.0', date: '2026-04-24', dateLabel: 'April 24, 2026', outcome: 'Event record · individual role not specified', summary: 'A Robo-Soccer event recorded for April 24, 2026.', details: ['Vigyanrang 2.0 Robo-Soccer is included in the supplied event records with the date April 24, 2026.', 'The host, individual responsibilities, participation outcome, and any prize for this specific event have not been supplied.', 'This event is kept distinct from the earlier Cultural Committee promotional work.'], related: [], evidence: evidence('vigyanrang-2-robo-soccer') },
  { slug: 'cultural-committee-promotion', title: 'Cultural Committee Promotional Work', category: 'Participation', areas: ['Leadership & awards'], context: 'Atria Institute of Technology', dateLabel: 'October 2024 – February 2025', outcome: 'Promotion team participation', summary: 'Promotional activity and institutional outreach for the college’s Vigyanrang cultural event.', details: ['Participated in promotional activities and supported outreach to REVA and Nagarjuna.', 'The recorded period is October 2024 – February 2025. No additional institutions or award outcomes are inferred.'], related: [{ label: 'Read the Cultural Committee experience', to: '/experience/cultural-committee' }], evidence: evidence('cultural-committee-promotion') },
  { slug: 'paytm-ai-hackathon', title: 'Paytm AI Hackathon', category: 'Participation', areas: ['Hackathons'], context: 'Paytm AI Hackathon', outcome: 'Participation', summary: 'Participation in the Paytm AI Hackathon.', details: ['The owner lists participation in the Paytm AI Hackathon.', 'The date, team composition, submitted project, round reached, and outcome beyond participation have not been supplied. No prize is claimed.'], related: [], evidence: evidence('paytm-ai-hackathon') },
  ...['mini-drone', 'micro-mouse', 'line-follower'].map(slug => {
    const project = projects.find(item => item.slug === slug)!
    return { slug, title: project.title, category: 'Project exploration' as const, areas: ['Robotics' as const], context: 'Engineering project record', outcome: 'Project record · completion unconfirmed', summary: project.summary, details: [project.problem, project.results], related: [{ label: `Explore ${project.title}`, to: `/projects/${slug}` }], evidence: evidence(slug) }
  }),
]

export const milestoneSections = [
  { title: 'All records', to: '/achievements' },
  { title: 'Robotics', to: '/achievements/robotics' },
  { title: 'Leadership & awards', to: '/achievements/leadership' },
  { title: 'Hackathons', to: '/achievements/hackathons' },
  { title: 'Microsoft Learn', to: '/achievements/microsoft-learn' },
]

export const findMilestone = (slug: string | undefined) => milestones.find(item => item.slug === slug)
