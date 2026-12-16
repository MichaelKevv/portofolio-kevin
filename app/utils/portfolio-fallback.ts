// Fallback content used when the Supabase database is unreachable or empty,
// so the portfolio still shows complete content instead of blank sections.

export const fallbackProfile = {
  id: 'fallback',
  name: 'Michael Kevin Adinata',
  email: 'kevinadinata08@gmail.com',
  bio: 'Fullstack Web Developer specializing in Laravel & PHP, with solid experience in modern web technologies. Passionate about building scalable, clean, and user-friendly digital solutions.',
  description:
    "Hi, I'm Kevin — a Fullstack Web Developer who loves building clean, efficient, and user-friendly web applications.\n\nI mainly work with Laravel & PHP on the backend, and HTML, CSS, JavaScript, and Tailwind CSS on the frontend. I enjoy turning ideas into real products, starting from system analysis and design all the way to implementation and testing.\n\nI hold a Bachelor's degree in Computer Science and have over 1 year of hands-on experience in software development and systems engineering. I'm also learning mobile development with Flutter, expanding my ability to build cross-platform solutions.\n\nI'm comfortable working independently or in a team, value clean and maintainable code, and always aim to deliver solutions that are efficient, scalable, and easy to use.",
  years_experience: 1,
  projects_completed: 5,
  linkedin: 'https://www.linkedin.com/in/michaelkevinadinata/',
  github: 'https://github.com/MichaelKevv',
  instagram: '',
  whatsapp: '+6285790291176',
  photo_url: '/mypic.jpg',
}

export const fallbackSkills = [
  {
    id: 'skill-fe',
    name: 'Frontend Development',
    icon: 'braces',
    description: 'Modern web interfaces with HTML5, CSS, JavaScript, and Tailwind CSS. Creating responsive and dynamic user experiences.',
  },
  {
    id: 'skill-be',
    name: 'Backend Systems',
    icon: 'server',
    description: 'Robust server-side solutions with PHP and Laravel. Building scalable RESTful APIs and web applications.',
  },
  {
    id: 'skill-db',
    name: 'Database Management',
    icon: 'database',
    description: 'Architecting and managing databases with MySQL. Designing efficient schemas and optimizing queries.',
  },
  {
    id: 'skill-mobile',
    name: 'Mobile Development',
    icon: 'smartphone',
    description: 'Cross-platform mobile applications with Flutter. Delivering smooth performance on all devices.',
  },
  {
    id: 'skill-seo',
    name: 'SEO & Performance',
    icon: 'zap',
    description: 'SEO optimization and keyword research using Google Analytics and Search Console for maximum visibility.',
  },
  {
    id: 'skill-design',
    name: 'System Design',
    icon: 'layers',
    description: 'System analysis and REST API integration. Building clean architectures and scalable solutions.',
  },
]

export const fallbackExperiences = [
  {
    id: 'exp-1',
    company: 'PT Cubiconia Kanaya Pratama',
    role: 'Fullstack Developer',
    period: 'Jan 2021 - Aug 2025',
    description: [
      'Developed internal licensing portal for Ministry of PUPR, including system architecture design, API integration, and database management',
      'Built LSP (Lembaga Sertifikasi Profesi) website with participant registration, examination, and digital certification systems',
      'Designed and developed Sales Canvasing Platform (web & mobile) for real-time sales monitoring with offline-online data synchronization',
      'Optimized application performance through RESTful API implementation, progressive UI/UX, and automated testing',
      'Collaborated with product, design, and QA teams to ensure applications meet business requirements and quality standards',
    ],
  },
  {
    id: 'exp-2',
    company: 'Ardalabs',
    role: 'Web Developer',
    period: 'Jan 2020 - Dec 2021',
    description: [
      'Contributed to development of Tracker KPU Partai website for Partai NasDem, covering requirements analysis, UI design, backend development, and data integration',
      'Implemented real-time data tracking and election results visualization features to support internal party monitoring',
      'Worked in cross-functional teams applying Agile/Scrum methodology to ensure development efficiency',
    ],
  },
]

export const fallbackEducation = [
  {
    id: 'edu-1',
    institution: 'Institut Teknologi Nasional Malang',
    degree: 'S1 Teknik Informatika',
    period: '2021 - 2025',
    gpa: '3.66 / 4.00',
    description:
      'Graduated with strong foundation in software development, system engineering, and modern web technologies. Specialized in fullstack development with focus on practical application and real-world project experience.',
  },
]

export const fallbackProjects = [
  {
    id: 'proj-1',
    title: 'Todo List App',
    description: 'Responsive task management application with local storage persistence, filtering, and daily progress tracking.',
    tech_stack: ['JavaScript', 'HTML5', 'CSS3'],
    github_url: 'https://github.com/MichaelKevv/CodingCamp-19Jan26-michaelkevinadinata',
    live_url: '',
    image_url: '',
  },
  {
    id: 'proj-2',
    title: 'Makandeket',
    description: 'Restaurant directory platform with advanced SEO optimization, Google Search integration, and analytics.',
    tech_stack: ['Laravel', 'MySQL', 'SEO'],
    github_url: 'https://github.com/MichaelKevv',
    live_url: '',
    image_url: '',
  },
  {
    id: 'proj-3',
    title: 'Gallery Web App (Aether)',
    description: 'Modern media gallery with cloud storage integration, real-time uploads, and file management.',
    tech_stack: ['JavaScript', 'Supabase', 'Cloud Storage'],
    github_url: 'https://github.com/MichaelKevv',
    live_url: '',
    image_url: '',
  },
  {
    id: 'proj-4',
    title: 'Blog App',
    description: 'Full-featured blogging platform with modern UI, secure authentication, and content management system.',
    tech_stack: ['Laravel', 'Tailwind CSS', 'Vite'],
    github_url: 'https://github.com/MichaelKevv',
    live_url: '',
    image_url: '',
  },
  {
    id: 'proj-5',
    title: 'Sipart',
    description: 'Integrated information system for efficient data processing and organizational management.',
    tech_stack: ['Laravel', 'MySQL', 'System Design'],
    github_url: 'https://github.com/MichaelKevv',
    live_url: '',
    image_url: '',
  },
]
