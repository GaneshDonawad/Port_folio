export type CredentialType = 'Professional certification' | 'Course completion certificate' | 'Microsoft Learn completion' | 'Learning badge' | 'Ongoing training'
export type CredentialIssuer = 'Infosys' | 'Intellipaat' | 'MongoDB' | 'Microsoft Learn' | 'Oracle' | 'Coursera' | 'Other Training'

export interface EvidenceFile {
  src: string
  kind: 'pdf' | 'image'
  label: string
}

export interface Credential {
  slug: string
  title: string
  issuer: CredentialIssuer
  type: CredentialType
  summary: string
  topics: string[]
  completionDate?: string
  verificationUrl?: string
  evidence: EvidenceFile[]
}

export interface Milestone {
  slug: string
  title: string
  category: 'Award' | 'Participation' | 'Leadership' | 'Membership' | 'Event' | 'Project exploration'
  areas: ('Robotics' | 'Leadership & awards' | 'Hackathons')[]
  context: string
  date?: string
  dateLabel?: string
  outcome: string
  summary: string
  details: string[]
  related: { label: string; to: string }[]
  evidence: EvidenceFile[]
}
