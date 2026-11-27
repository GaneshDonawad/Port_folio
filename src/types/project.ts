export interface ProjectMedia {
  src: string
  alt: string
  caption: string
}

export interface Project {
  slug: string
  title: string
  shortTitle: string
  category: string
  featured: boolean
  summary: string
  stack: string[]
  status: string
  problem: string
  objectives: string[]
  architecture: { label: string; nodes: string[]; note: string }
  implementation: string[]
  challenges: string
  contributions: string
  evaluation: string[]
  results: string
  media: ProjectMedia[]
  repository?: string
  demo?: string
}
