import { projects } from './projects'

export const skillGroups = [
  { id: 'programming', title: 'Programming', description: 'The languages used to express ideas, work with data, and build interfaces.', skills: ['Python', 'SQL', 'C', 'Java', 'JavaScript', 'TypeScript', 'HTML', 'CSS'] },
  { id: 'ai', title: 'AI & Machine Learning', description: 'From model development to computer vision and semantic matching.', skills: ['Scikit-learn', 'CNN', 'YOLOv7', 'YOLO11', 'OpenCV', 'Sentence-Transformers', 'Model Evaluation'] },
  { id: 'data', title: 'Data', description: 'Preparing, exploring, analyzing, and communicating information.', skills: ['NumPy', 'Pandas', 'Seaborn', 'EDA', 'Power BI', 'Tableau', 'Streamlit', 'Excel'] },
  { id: 'web', title: 'Web & Databases', description: 'Interfaces, APIs, and the stores behind data-driven applications.', skills: ['React', 'FastAPI', 'PostgreSQL', 'MongoDB', 'MySQL', 'ChromaDB'] },
  { id: 'tools', title: 'Tools & Hardware', description: 'Working across software environments, connected systems, and physical design.', skills: ['Docker', 'Linux', 'ESP32-S3', 'IoT', 'CAD', '3D Modeling'] },
]

const listed = new Set(skillGroups.flatMap(group => group.skills))
export const additionalProjectTechnologies = [...new Set(projects.flatMap(project => project.stack))].filter(technology => !listed.has(technology) && !['Seeed Studio XIAO ESP32-S3', 'Embedded Systems', 'Wireless Communication', 'Water-Level Monitoring'].includes(technology))

export function projectsForSkill(skill: string) {
  if (skill === 'Model Evaluation') return projects.filter(project => ['customer-churn', 'yolo-object-detection'].includes(project.slug))
  return projects.filter(project => project.stack.includes(skill) || (skill === 'ESP32-S3' && project.slug === 'esp32-desk-buddy'))
}
