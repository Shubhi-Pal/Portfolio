import type {
  CertificationItem,
  EducationItem,
  NavLinkItem,
  PersonalInfo,
  ProjectItem,
  SkillCategory,
} from '../types/portfolio';

/**
 * Central portfolio configuration.
 * Update placeholder values (email, LinkedIn URL, and project GitHub URLs)
 * here and the entire website updates automatically.
 */
export const PERSONAL_INFO: PersonalInfo = {
  name: 'Shubhi Pal',
  initials: 'SP',
  greeting: "Hi, I'm Shubhi Pal",
  headline: 'Aspiring Java Full Stack Developer',
  intro:
    'B.Tech Computer Science Engineering student at Invertis University focused on Java programming, backend APIs, and building reliable real-world web applications.',
  careerGoal: 'Java Developer / Full Stack Developer',
  location: 'Bareilly, Uttar Pradesh, India',
  // TODO: Replace with your real email address and set isEmailPlaceholder to false
  email: '[Add my email]',
  isEmailPlaceholder: true,
  // Note: Double-check casing/underscore between your profile (shubhi_pal) and repository owner (Shubhi-Pal)
  githubUrl: 'https://github.com/shubhi_pal',
  githubHandle: 'shubhi_pal',
  // TODO: Replace null with your LinkedIn profile URL string, e.g. 'https://linkedin.com/in/your-handle'
  linkedinUrl: null,
  linkedinPlaceholder: '[Add LinkedIn profile URL]',
};

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_PARAGRAPHS: string[] = [
  "I'm Shubhi Pal, a B.Tech Computer Science Engineering student at Invertis University, Bareilly (Class of 2027). I enjoy turning concepts into working software, with a growing focus on Java programming, backend engineering, and full-stack web development.",
  'Through academic coursework and hands-on projects, I have worked with REST APIs using Java and Spring Boot, relational databases with MySQL, Python-based web and AI applications, and modern frontend technologies including React and TypeScript.',
  'My goal is to contribute as a Java Developer or Full Stack Developer where I can write clean, maintainable code, strengthen my Data Structures and Algorithms foundations, and build practical real-world software.',
];

export const CAREER_INTERESTS = [
  {
    title: 'Java & Backend Development',
    description:
      'Building structured server-side applications, REST APIs, and authentication flows with Java, Spring Boot, and MySQL.',
  },
  {
    title: 'Full Stack Web Applications',
    description:
      'Connecting clean, responsive interfaces built with HTML, CSS, JavaScript, React, and TypeScript to dependable backend services.',
  },
  {
    title: 'Problem Solving & Foundations',
    description:
      'Continuously strengthening core Computer Science fundamentals, SQL querying, and basic Data Structures and Algorithms.',
  },
];

/**
 * Only technologies actually worked with are listed.
 * Adjust any Beginner / Intermediate label here to reflect your current comfort level.
 */
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    description: 'Core languages used across coursework and project development.',
    skills: [
      { name: 'Java', level: 'Intermediate' },
      { name: 'Python', level: 'Intermediate' },
      { name: 'JavaScript', level: 'Intermediate' },
      { name: 'TypeScript', level: 'Beginner' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Technologies for building responsive user interfaces.',
    skills: [
      { name: 'HTML5', level: 'Intermediate' },
      { name: 'CSS3', level: 'Intermediate' },
      { name: 'JavaScript', level: 'Intermediate' },
      { name: 'React.js', level: 'Beginner' },
      { name: 'Tailwind CSS', level: 'Beginner' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'Server-side programming, frameworks, and API architecture.',
    skills: [
      { name: 'Java', level: 'Intermediate' },
      { name: 'Spring Boot', level: 'Beginner' },
      { name: 'REST APIs', level: 'Beginner' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    description: 'Relational data modeling and structured querying.',
    skills: [
      { name: 'MySQL', level: 'Intermediate' },
      { name: 'SQL', level: 'Intermediate' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    description: 'Version control, editors, and API testing workflow.',
    skills: [
      { name: 'Git', level: 'Beginner' },
      { name: 'GitHub', level: 'Intermediate' },
      { name: 'VS Code', level: 'Intermediate' },
      { name: 'Postman', level: 'Beginner' },
    ],
  },
  {
    id: 'other',
    title: 'Other',
    description: 'CS fundamentals and Python data-handling utilities.',
    skills: [
      { name: 'Basic Data Structures & Algorithms', level: 'Beginner' },
      { name: 'NumPy', level: 'Beginner' },
      { name: 'Pandas', level: 'Beginner' },
      { name: 'Excel', level: 'Beginner' },
    ],
  },
];

/**
 * Actual projects only — no invented features, metrics, or links.
 * Replace `githubUrl: null` with your GitHub repository URL once uploaded,
 * and replace preview images in public/projects/ with your real screenshots when available.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'jwt-auth-system',
    title: 'JWT Authentication System',
    subtitle: 'Java & Spring Boot Backend Security',
    description:
      'A Java and Spring Boot authentication project implementing JWT-based authentication with MySQL database integration, protected REST APIs, and Postman API testing.',
    features: [
      'JWT-based authentication workflow',
      'User registration and login endpoints',
      'MySQL database integration',
      'Protected REST APIs',
      'API testing performed with Postman',
    ],
    note: 'Add your GitHub repository URL in src/data/portfolio.ts once published. Update status to "Completed" or "In Progress" as appropriate.',
    technologies: ['Java', 'Spring Boot', 'JWT', 'MySQL', 'REST APIs', 'Postman'],
    image: '/projects/jwt-auth.jpg',
    imageAlt: 'Preview illustration of JWT Authentication System REST API endpoints and token flow',
    githubUrl: null,
    githubPlaceholderLabel: '[Add repository URL]',
    status: 'Repo Pending',
    category: 'Java & Backend',
  },
  {
    id: 'ai-video-assistant',
    title: 'AI Video Assistant',
    subtitle: 'Speech-to-Text & RAG Q&A App',
    description:
      'An AI-powered video assistant built with Python and Streamlit that supports YouTube and local videos, transcribes speech with Whisper, and answers questions using Mistral AI, ChromaDB, and RAG.',
    features: [
      'YouTube and local video support',
      'Speech-to-text transcription using Whisper',
      'Mistral AI integration',
      'ChromaDB vector storage and RAG-based question answering',
      'Built with Python and Streamlit',
    ],
    note: 'Add your GitHub repository URL in src/data/portfolio.ts once published. Update status to "Completed" or "In Progress" as appropriate.',
    technologies: ['Python', 'Streamlit', 'Whisper', 'Mistral AI', 'ChromaDB', 'RAG'],
    image: '/projects/ai-video-assistant.jpg',
    imageAlt: 'Preview illustration of AI Video Assistant with video transcription and RAG chat interface',
    githubUrl: null,
    githubPlaceholderLabel: '[Add repository URL]',
    status: 'Repo Pending',
    category: 'AI & Python',
  },
  {
    id: 'hospital-management-system',
    title: 'Hospital Management System',
    subtitle: 'Python Flask & MySQL Web Application',
    description:
      'A hospital management web application built using Python, Flask, MySQL, HTML, and CSS.',
    features: [
      'Built with Python and Flask backend',
      'MySQL relational database integration',
      'HTML and CSS frontend templates',
      'Placeholder: list only your implemented modules here in src/data/portfolio.ts',
    ],
    note: 'Intentionally kept free of assumed modules. Edit the features list in src/data/portfolio.ts to reflect only what you have implemented.',
    technologies: ['Python', 'Flask', 'MySQL', 'HTML', 'CSS'],
    image: '/projects/hospital-management.jpg',
    imageAlt: 'Minimal dark preview illustration of Hospital Management System built with Flask and MySQL',
    githubUrl: null,
    githubPlaceholderLabel: '[Add repository URL]',
    status: 'In Progress',
    category: 'AI & Python',
  },
  {
    id: 'coffee-shop-website',
    title: 'Coffee Shop Website',
    subtitle: 'Responsive Frontend Website',
    description:
      'A responsive coffee shop website showcasing clean layout design and modern frontend styling across desktop, tablet, and mobile screens.',
    features: [
      'Responsive layout adapting across screen sizes',
      'Clean coffee shop page structure built with HTML and CSS',
      // Add JavaScript feature note here if used in your repository
    ],
    note: 'Verify in your repository whether JavaScript was used, and add "JavaScript" to technologies if applicable.',
    technologies: ['HTML', 'CSS'],
    image: '/projects/coffee-shop.jpg',
    imageAlt: 'Illustrative preview of a responsive artisanal Coffee Shop website hero section',
    githubUrl: 'https://github.com/Shubhi-Pal/Coffee-Shop-Website',
    status: 'Completed',
    category: 'Web Development',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech in Computer Science Engineering',
    institution: 'Invertis University',
    period: '2023 – 2027',
    graduationYear: '2027',
    location: 'Bareilly, Uttar Pradesh, India',
    highlights: [
      'Undergraduate focus in core Computer Science Engineering fundamentals',
      'Building practical projects across Java, Python, web development, and MySQL',
      'Preparing for Java Developer and Full Stack Developer roles',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'ibm-python',
    title: 'IBM Python Certification',
    issuer: 'IBM',
    focus: 'Python Programming',
    dateLabel: '[Add completion date]',
    credentialUrl: null,
  },
  {
    id: 'ibm-ai',
    title: 'IBM Artificial Intelligence Certification',
    issuer: 'IBM',
    focus: 'Artificial Intelligence Fundamentals',
    dateLabel: '[Add completion date]',
    credentialUrl: null,
  },
  {
    id: 'ms-sysadmin',
    title: 'Microsoft Career Essentials in System Administration',
    issuer: 'Microsoft',
    focus: 'System Administration Essentials',
    dateLabel: '[Add completion date]',
    credentialUrl: null,
  },
];
