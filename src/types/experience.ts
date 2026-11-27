export interface ExperienceAttachment {
  kind: 'image' | 'pdf'
  label: string
  src: string
  description: string
  alt?: string
}

export interface RelatedExperienceItem {
  name: string
  description: string
  note?: string
}

export interface Experience {
  slug: string
  role: string
  organization: string
  category: string
  period: string
  periodNote?: string
  summary: string
  responsibilities: string[]
  capabilities: string[]
  related: RelatedExperienceItem[]
  photographs: ExperienceAttachment[]
  documents: ExperienceAttachment[]
}
