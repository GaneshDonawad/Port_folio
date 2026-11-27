import type { Credential, CredentialIssuer, CredentialType } from '../types/learning'

export const credentialIssuers: CredentialIssuer[] = ['Infosys', 'Intellipaat', 'MongoDB', 'Microsoft Learn', 'Oracle', 'Coursera', 'Other Training']
export const credentialTypes: CredentialType[] = ['Professional certification', 'Course completion certificate', 'Microsoft Learn completion', 'Learning badge', 'Ongoing training']

function credential(slug: string, title: string, issuer: CredentialIssuer, type: CredentialType, summary: string, topics: string[]): Credential {
  return { slug, title, issuer, type, summary, topics, evidence: [
    { src: `/documents/certifications/${slug}/${type === 'Ongoing training' ? 'training-record' : 'certificate'}.pdf`, kind: 'pdf', label: type === 'Ongoing training' ? 'Training record' : 'Credential document' },
    { src: `/images/certifications/${slug}/${type === 'Ongoing training' ? 'training-record' : 'certificate'}.webp`, kind: 'image', label: `${title} — ${type === 'Ongoing training' ? 'training record' : 'credential'} image` },
  ] }
}

const course: CredentialType = 'Course completion certificate'
const learn: CredentialType = 'Microsoft Learn completion'

export const credentials: Credential[] = [
  credential('infosys-ai-first-software-engineering', 'AI-first Software Engineering', 'Infosys', course, 'Learning focused on the role of AI in software engineering. Listed in the owner’s course-completion records.', ['AI', 'Software engineering']),
  credential('infosys-prompt-engineering', 'Prompt Engineering', 'Infosys', course, 'Course learning in constructing prompts for generative AI interactions.', ['Prompt engineering', 'Generative AI']),
  credential('infosys-gpt3-developers', 'OpenAI GPT-3 for Developers', 'Infosys', course, 'Developer-oriented learning about GPT-3, preserving the supplied course title and model generation.', ['GPT-3', 'AI application development']),
  credential('infosys-openai-gpt-models', 'Introduction to OpenAI GPT Models', 'Infosys', course, 'Introductory learning about the OpenAI GPT model family.', ['GPT models', 'Generative AI foundations']),
  credential('infosys-ai-for-all', 'Artificial Intelligence for All', 'Infosys', course, 'An introductory AI course included in the owner’s learning record.', ['Artificial intelligence', 'AI foundations']),
  credential('infosys-generative-ai-for-all', 'Generative AI for All', 'Infosys', course, 'Foundational learning in generative AI concepts.', ['Generative AI', 'AI foundations']),
  credential('infosys-introduction-nlp', 'Introduction to Natural Language Processing', 'Infosys', course, 'Introductory study of natural language processing.', ['Natural language processing', 'Language-based AI']),
  credential('infosys-identity-governance', 'Identity Governance and Administration', 'Infosys', course, 'Learning focused on identity governance and administration.', ['Identity governance', 'Identity administration']),
  credential('infosys-network-security', 'Network Security Essentials', 'Infosys', course, 'Foundational learning about network security.', ['Network security', 'Security foundations']),
  credential('infosys-security-standards', 'Security Standards and Regulations', 'Infosys', course, 'Learning about security standards and regulatory context.', ['Security standards', 'Security regulations']),
  credential('infosys-introduction-cyber-security', 'Introduction to Cyber Security', 'Infosys', course, 'Introductory study of cyber security concepts.', ['Cyber security', 'Security foundations']),
  credential('infosys-information-security', 'Fundamentals of Information Security', 'Infosys', course, 'Foundational study of information security.', ['Information security', 'Security fundamentals']),
  credential('intellipaat-microsoft-sql', 'Microsoft SQL Certification Training', 'Intellipaat', course, 'SQL training listed under Intellipaat. The training title is retained; it is not presented as a Microsoft-issued professional certification.', ['SQL', 'Database querying']),
  credential('intellipaat-data-science', 'Data Science Certification Program', 'Intellipaat', 'Ongoing training', 'An ongoing data science training program. Completion and a final certificate are not claimed.', ['Data science']),
  credential('mongodb-basics', 'MongoDB Basics', 'MongoDB', course, 'Foundational learning about MongoDB.', ['MongoDB', 'Database fundamentals']),
  credential('mongodb-atlas', 'Getting Started with MongoDB Atlas', 'MongoDB', course, 'Introductory learning focused on MongoDB Atlas.', ['MongoDB Atlas', 'MongoDB']),
  credential('mongodb-document-model', 'MongoDB and the Document Model', 'MongoDB', course, 'Learning focused on MongoDB’s document model.', ['MongoDB', 'Document data model']),
  credential('microsoft-manage-secure-power-bi', 'Manage and Secure Power BI', 'Microsoft Learn', learn, 'Microsoft Learn completion focused on managing and securing Power BI.', ['Power BI', 'Management', 'Security']),
  credential('microsoft-data-analytics', 'Get Started with Microsoft Data Analytics', 'Microsoft Learn', learn, 'Introductory Microsoft Learn study of data analytics.', ['Data analytics', 'Microsoft analytics']),
  credential('microsoft-dax-semantic-models', 'Use DAX in Semantic Models', 'Microsoft Learn', learn, 'Microsoft Learn completion centered on DAX and semantic models.', ['DAX', 'Semantic models']),
  credential('microsoft-model-power-bi', 'Model Data with Power BI', 'Microsoft Learn', learn, 'Microsoft Learn completion in Power BI data modeling.', ['Power BI', 'Data modeling']),
  credential('microsoft-prepare-visualize-power-bi', 'Prepare and Visualize Data with Microsoft Power BI', 'Microsoft Learn', learn, 'Learning that connects data preparation with visualization in Power BI.', ['Power BI', 'Data preparation', 'Data visualization']),
  credential('microsoft-prepare-data-analysis', 'Prepare Data for Analysis with Power BI', 'Microsoft Learn', learn, 'Microsoft Learn completion focused on preparing data for analysis.', ['Power BI', 'Data preparation', 'Data analysis']),
  credential('microsoft-design-reports', 'Design Effective Reports in Power BI', 'Microsoft Learn', learn, 'Microsoft Learn completion focused on report design in Power BI.', ['Power BI', 'Report design']),
  credential('oracle-generative-ai-professional-2025', 'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional', 'Oracle', 'Professional certification', 'The owner lists this Oracle professional certification. “2025” is part of the supplied credential title; it is not used as an inferred completion date.', ['Oracle Cloud Infrastructure', 'Generative AI']),
]

export const microsoftLearnProfile = { badges: 26, trophies: 7, level: 7, attribution: 'Owner-reported profile snapshot. Capture date and profile verification link have not been supplied.' }
export const findCredential = (slug: string | undefined) => credentials.find(item => item.slug === slug)
