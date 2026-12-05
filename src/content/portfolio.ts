import portraitImage from '../assets/sangwa-de-joie.jpeg'

export type Project = {
  title: string
  summary: string
  features: string[]
  technologies: string[]
  status: 'Planned' | 'In progress' | 'Completed'
  mark: string
}

export type TimelineEntry = {
  period: string
  title: string
  detail: string
  status?: string
}

// EDIT THIS FILE to update the portfolio. The UI reads its content from here.
// Add another object to any list to create another card, project, skill group,
// education item, or experience item. Keep image files in src/assets.
export const portfolio = {
  identity: {
    fullName: 'Sangwa De Joie',
    profession: 'Software Engineer',
    location: 'Kigali, Rwanda',
    portrait: portraitImage,
    portraitYear: '2026',
    portraitCaption: 'Backend-focused full-stack developer with a practical engineering mindset.',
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
    headline: 'building practical web applications and reliable backend systems.',
    introduction: 'I turn real-world problems into useful, maintainable software. I work mainly with Java, Spring Boot, React, and modern web technologies, with a growing focus on reliable backend architecture.',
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
    { icon: 'web', title: 'Web applications', description: 'I build responsive web experiences that connect clear interfaces with dependable application logic.' },
    { icon: 'backend', title: 'Backend systems & APIs', description: 'I develop structured backend services and REST APIs using Java, Spring Boot, and relational databases.' },
    { icon: 'business', title: 'Business software', description: 'I design practical systems for managing operations, records, workflows, and everyday business information.' },
  ],
  projects: [
    { title: 'Accubook', summary: 'A proposed unified workspace for small and medium-sized businesses to coordinate operations and make better decisions.', features: ['Inventory, sales & purchasing', 'Financial reporting', 'Customer & supplier records', 'Business analytics'], technologies: ['Java', 'Spring Boot', 'React', 'PostgreSQL'], status: 'In progress', mark: 'AB' },
    { title: 'community issue reporter', summary: 'A Community Issue Reporting System that enables citizens to report local problems and allows authorities to manage, track, and resolve reported issues efficiently.',features: ['Community issue reporting','Issue categorization and location tracking','Issue assignment to responsible authorities','Issue status tracking (Pending, In Progress, Resolved)','Issue resolution and feedback'],technologies: ['Java','Spring Boot','React','PostgreSQL'],status: 'In progress',mark: 'CR'}
 ] satisfies Project[],
  skillGroups: [
    { title: 'Backend development', primary: true, skills: [['Java', 85], ['Spring Boot', 80], ['RESTful APIs', 80], ['JPA / Hibernate', 70], ['Spring Security', 65]] },
    { title: 'Frontend development', primary: true, skills: [['HTML5', 80], ['JavaScript', 75], ['CSS3', 75], ['Tailwind CSS', 70], ['React.js', 65]] },
    { title: 'Data & databases', primary: true, skills: [['MySQL', 75], ['SQL', 75], ['PostgreSQL', 70], ['Oracle Database', 60]] },
    { title: 'Tools & workflow', primary: true, skills: [['GitHub', 85], ['IntelliJ IDEA', 85], ['Git', 80], ['Postman', 80], ['VS Code', 80], ['Oracle SQL Developer', 65], ['Figma', 45]] },
    { title: 'Developing skills', primary: false, skills: [['Software Testing', 50], ['Docker', 40], ['Supabase', 35], ['CI/CD', 35], ['Node.js', 35], ['Express.js', 30], ['MongoDB', 30], ['AWS', 30], ['Firebase', 30]] },
  ] as const,
  education: [
    { period: '2025 — Present', title: 'Adventist University of Central Africa', detail: "Bachelor's Degree in Software Engineering\nDepartment of Software Engineering", status: 'Currently studying' },
    { period: '2025', title: 'Groupe Scolaire Mater Dei', detail: 'Completed secondary education.' },
  ] satisfies TimelineEntry[],
  // Add work history here later. The Experience section appears automatically.
  // Example: { period: '2027 — Present', title: 'Company — Role', detail: 'What you did and achieved.' }
  experience: [] as TimelineEntry[],
  learning: ['Node.js', 'Express.js', 'MongoDB', 'Docker', 'Cloud technologies', 'CI/CD practices', 'Software testing'],
  contactIntro: "I'm open to learning opportunities, software engineering collaborations, and conversations about practical products.",
}
