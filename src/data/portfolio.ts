export const profile = {
  name: 'Ganesh Laxman Donawad',
  email: 'ganeshdonawad007@gmail.com',
  github: 'https://github.com/GaneshDonawad',
  linkedin: 'https://www.linkedin.com/in/ganeshdonawad',
  portrait: '/images/profile/ganesh-profile.jpg',
  resume: '/documents/ganesh-donawad-resume.pdf',
  institution: 'Atria Institute of Technology',
  location: 'Bengaluru, India',
  degree: 'B.E. in Artificial Intelligence & Machine Learning',
  graduation: '2027',
  cgpa: '8.56',
}

export const navigation = [
  { label: 'Home', to: '/#home' },
  { label: 'About', to: '/#about' },
  { label: 'Experience', to: '/experience' },
  { label: 'Projects', to: '/projects' },
  { label: 'Skills', to: '/skills' },
  { label: 'Credentials', to: '/credentials' },
  { label: 'Achievements', to: '/achievements' },
  { label: 'Contact', to: '/contact' },
] as const

export const interests = [
  { icon: 'intelligence', title: 'Intelligent software', text: 'Exploring how machine learning and computer vision can turn complex problems into useful applications.', tags: 'AI / ML · COMPUTER VISION' },
  { icon: 'data', title: 'Data-driven engineering', text: 'Connecting data, analysis, and software to build applications grounded in meaningful information.', tags: 'DATA SCIENCE · FULL-STACK' },
  { icon: 'hardware', title: 'Beyond the screen', text: 'Bringing software into the physical world through robotics, embedded systems, and IoT exploration.', tags: 'ROBOTICS · EMBEDDED · IoT' },
] as const
