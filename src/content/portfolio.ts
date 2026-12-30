import portraitImage from '../assets/sangwa-de-joie.jpeg'
import cloudComputingCertificate from '../assets/certificates/ibm-cloud-computing-fundamentals.pdf?url'
import cloudComputingPreview from '../assets/certificates/ibm-cloud-computing-fundamentals.png'

export type Project = {
  title: string
  summary: string
  features: string[]
  technologies: string[]
  status: 'Concept' | 'Planned' | 'In progress' | 'Completed'
  mark: string
}

export type TimelineEntry = {
  period: string
  title: string
  detail: string
  status?: string
}

export type Certificate = {
  title: string
  issuer: string
  issued: string
  preview: string
  pdf: string
  verificationUrl: string
}

// EDIT THIS FILE to update the portfolio. The UI reads its content from here.
// Add another object to any list to create another card, project, skill group,
// education item, certificate, or experience item. Keep image files in src/assets.
export const portfolio = {
  identity: {
    fullName: 'Sangwa De Joie',
    profession: 'Software Engineering Student | Backend Developer',
    location: 'Kigali, Rwanda',
    portrait: portraitImage,
    portraitYear: '2026',
    portraitCaption: 'Software Engineering student focused on backend development.',
  },
  contact: {
    email: 'sangwadejoie10@gmail.com',
    phone: '+250796196203',
    phoneDisplay: '+250 796 196 203',
    linkedin: 'https://www.linkedin.com/in/sangwa-de-joie/',
    linkedinLabel: 'sangwa-de-joie',
    github: 'https://github.com/dejoiesangwa',
    githubLabel: 'dejoiesangwa',
  },
  hero: {
    greeting: "Hi, I'm Sangwa De Joie.",
    introduction: 'I am developing practical software engineering skills through Java, Spring Boot, React, and modern web technologies, with a particular interest in reliable backend systems.',
  },
  philosophy: 'Building practical solutions to real-world problems.',
  about: {
    heading: 'Curious about the problem.',
    emphasis: 'Careful with the solution.',
    paragraphs: [
      "I'm a Software Engineering student at the Adventist University of Central Africa with a strong interest in backend development and software engineering. My primary focus is building applications and systems using Java and Spring Boot, while also developing my skills in modern frontend technologies.",
      "I enjoy understanding real-world problems and turning them into practical software solutions. I'm particularly interested in business management systems, application development, and building reliable backend architectures.",
    ],
    belief: 'I believe good software should be useful, maintainable, and designed around the problems it aims to solve.',
  },
  services: [
    { icon: 'web', title: 'Web applications', description: 'I practice building responsive web interfaces using React and modern frontend technologies.' },
    { icon: 'backend', title: 'Backend systems & APIs', description: 'My technical interests include structured backend services and REST APIs using Java, Spring Boot, and relational databases.' },
    { icon: 'business', title: 'Business software', description: 'I am interested in practical systems for managing operations, records, workflows, and everyday business information.' },
  ],
  projects: [
    { title: 'Accubook', summary: 'I contributed to early backend development for an in-progress workspace intended to help small and medium-sized businesses coordinate daily operations and organize business information.', features: ['Inventory, sales & purchasing', 'Financial reporting', 'Customer & supplier records', 'Business analytics'], technologies: ['Java', 'Spring Boot', 'React', 'PostgreSQL'], status: 'In progress', mark: 'AB' },
    { title: 'Community Issue Reporting System', summary: 'A proposed system to enable citizens to report local problems and help authorities manage, track, and resolve reported issues.', features: ['Community issue reporting', 'Issue categorization and location tracking', 'Issue assignment to responsible authorities', 'Issue status tracking (Pending, In Progress, Resolved)', 'Issue resolution and feedback'], technologies: ['Java', 'Spring Boot', 'React', 'PostgreSQL'], status: 'Concept', mark: 'CR' },
  ] satisfies Project[],
  skillGroups: [
    { title: 'Backend development', primary: true, skills: ['Java', 'Spring Boot', 'RESTful APIs', 'JPA / Hibernate', 'Spring Security'] },
    { title: 'Frontend development', primary: true, skills: ['HTML5', 'JavaScript', 'CSS3', 'Tailwind CSS', 'React.js'] },
    { title: 'Data & databases', primary: true, skills: ['MySQL', 'SQL', 'PostgreSQL', 'Oracle Database'] },
    { title: 'Tools & workflow', primary: true, skills: ['GitHub', 'IntelliJ IDEA', 'Git', 'Postman', 'VS Code', 'Oracle SQL Developer', 'Figma'] },
    { title: 'Developing skills', primary: false, skills: ['Software testing', 'Docker', 'Supabase', 'CI/CD', 'Node.js', 'Express.js', 'MongoDB', 'AWS', 'Firebase'] },
  ] as const,
  education: [
    { period: '2025 — Present', title: 'Adventist University of Central Africa', detail: "Bachelor's Degree in Software Engineering\nDepartment of Software Engineering", status: 'Currently studying' },
    { period: '2025', title: 'Groupe Scolaire Mater Dei', detail: 'Completed secondary education.' },
  ] satisfies TimelineEntry[],
  certificates: [
    {
      title: 'Cloud Computing Fundamentals',
      issuer: 'IBM SkillsBuild',
      issued: 'December 30, 2026',
      preview: cloudComputingPreview,
      pdf: cloudComputingCertificate,
      verificationUrl: 'https://www.credly.com/badges/f9cf7bf5-bc2f-4ae7-9052-e088e791f5b4',
    },
  ] satisfies Certificate[],
  // Add work history here later. The Experience section appears automatically.
  // Example: { period: '2027 — Present', title: 'Company — Role', detail: 'What you did and achieved.' }
  experience: [] as TimelineEntry[],
  learning: ['Node.js', 'Express.js', 'MongoDB', 'Docker', 'Cloud technologies', 'CI/CD practices', 'Software testing'],
  contactIntro: "I'm open to learning opportunities, software engineering collaborations, and conversations about practical products.",
}
