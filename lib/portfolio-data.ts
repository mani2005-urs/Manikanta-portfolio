import {
  BrainCircuit,
  Braces,
  Database,
  ListTodo,
  Lock,
  Mail,
  Monitor,
  Network,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Trophy,
  Workflow,
  type LucideIcon,
} from 'lucide-react'

export const site = {
  name: 'Manikanta Suda',
  title: 'Software Engineer | AI/ML Developer',
  location: 'Hyderabad, India',
  // Replace with your real email address; the contact form and email buttons use it.
  email: 'your-email@example.com',
  githubUrl: 'https://github.com/mani2005-urs',
  linkedinUrl: 'https://www.linkedin.com/in/manikantasuda/',
  // Place your resume PDF at public/resume.pdf.
  resumeUrl: '/resume.pdf',
  description:
    'Computer Science Engineering student building intelligent applications and scalable software with Java, Python, machine learning and modern web technologies.',
  typingWords: [
    'Software Developer',
    'AI/ML Developer',
    'Problem Solver',
    'Full Stack Developer',
  ],
  heroTagline:
    'Building Intelligent Solutions. Developing Software. Solving Real Problems.',
  heroSummary:
    'Computer Science Engineering student specializing in software development, Java, Python and Artificial Intelligence & Machine Learning.',
} as const

export const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
] as const

export const introduction =
  'I am a Computer Science Engineering student passionate about building intelligent applications and scalable software solutions. I enjoy solving real-world problems through software development, machine learning, and modern web technologies.'

export const aboutHighlights = [
  'Computer Science Engineering student graduating in 2027.',
  'Strong interest in software engineering and AI/ML.',
  'Experience building practical academic and personal projects.',
  'Interest in backend development, machine learning and problem-solving.',
  'Continuous learning and technical skill development.',
]

export const focusAreas: { label: string; icon: LucideIcon }[] = [
  { label: 'Backend development', icon: Server },
  { label: 'Machine learning', icon: BrainCircuit },
  { label: 'Problem-solving', icon: Workflow },
]

export const skillCategories: {
  title: string
  icon: LucideIcon
  skills: string[]
}[] = [
  {
    title: 'Programming Languages',
    icon: Braces,
    skills: ['Java', 'Python', 'JavaScript', 'SQL'],
  },
  {
    title: 'Frontend',
    icon: Monitor,
    skills: ['HTML', 'CSS', 'React', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    icon: Server,
    skills: ['FastAPI', 'REST APIs'],
  },
  {
    title: 'AI/ML & Data Science',
    icon: BrainCircuit,
    skills: [
      'Machine Learning',
      'Natural Language Processing',
      'Random Forest',
      'Pandas',
      'NumPy',
      'Scikit-learn',
    ],
  },
  {
    title: 'Database & Tools',
    icon: Database,
    skills: ['MySQL', 'Supabase', 'Git', 'GitHub'],
  },
]

export type Project = {
  title: string
  description: string
  icon: LucideIcon
  technologies: string[]
  highlights: string[]
  // Placeholder until each project's repository URL is provided.
  repoUrl: string
}

const repositoryPlaceholder = 'https://github.com/mani2005-urs?tab=repositories'

export const projects: Project[] = [
  {
    title: 'Loan Default Prediction System',
    description:
      'A machine learning-based loan default prediction application with a modern web interface and backend API.',
    icon: BrainCircuit,
    technologies: ['Python', 'FastAPI', 'Supabase', 'Next.js', 'Machine Learning'],
    highlights: [
      'Loan default prediction.',
      'Backend API integration.',
      'Database integration.',
      'Dataset containing 255,347 records and 18 features.',
    ],
    repoUrl: repositoryPlaceholder,
  },
  {
    title: 'Email Spam Prediction Dashboard',
    description:
      'An email spam classification system built with Natural Language Processing and Random Forest.',
    icon: Mail,
    technologies: ['Python', 'TF-IDF', 'Random Forest', 'FastAPI', 'Streamlit'],
    highlights: [
      'Text preprocessing and feature extraction.',
      'TF-IDF with 5,000 features.',
      'Random Forest classification.',
      'Achieved 98.595% accuracy.',
    ],
    repoUrl: repositoryPlaceholder,
  },
  {
    title: 'Quantum Image Encryption & Decryption',
    description:
      'A project exploring quantum-inspired image encryption and secure image communication.',
    icon: Lock,
    technologies: ['Python', 'NEQR', 'QAST', 'BB84', 'XOR'],
    highlights: [
      'Image encryption and decryption.',
      'Quantum-inspired image representation.',
      'Secure communication concepts.',
    ],
    repoUrl: repositoryPlaceholder,
  },
  {
    title: 'SkillGraph Wexa',
    description:
      'An intelligent skill-based application with a modern frontend and backend architecture.',
    icon: Network,
    technologies: ['FastAPI', 'React', 'Vite', 'Tailwind CSS', 'Axios', 'CognoDB'],
    highlights: [
      'API-based architecture.',
      'Responsive React frontend.',
      'Backend deployment using Render.',
      'Frontend deployment using Vercel.',
    ],
    repoUrl: repositoryPlaceholder,
  },
  {
    title: 'TodoApp',
    description: 'A Java-based task management application.',
    icon: ListTodo,
    technologies: ['Java 21', 'Apache Tomcat', 'MySQL'],
    highlights: [
      'Task management functionality.',
      'Database integration.',
      'Java web application architecture.',
    ],
    repoUrl: repositoryPlaceholder,
  },
]

export const achievements: {
  title: string
  detail: string
  icon: LucideIcon
  tags?: string[]
}[] = [
  {
    title: 'TCS CodeVita Season 13',
    detail: 'Reached Global Rank 1400 in the international competitive programming contest.',
    icon: Trophy,
  },
  {
    title: 'LeetCode',
    detail: 'Solved 200+ problems covering data structures, algorithms and problem-solving patterns.',
    icon: Terminal,
  },
  {
    title: 'AI/ML 100-Day Bootcamp',
    detail: 'Completed a 100-day program covering core machine learning and modern AI topics.',
    icon: Sparkles,
    tags: [
      'Python',
      'EDA',
      'SQL',
      'Supervised ML',
      'NLP',
      'CNN',
      'LLMs',
      'RAG',
    ],
  },
  {
    title: 'Cisco Certifications',
    detail: 'Earned Cisco certifications, including the Cisco Networking certification.',
    icon: ShieldCheck,
  },
]

export const education: {
  degree: string
  institution: string
  period?: string
  detail: string
}[] = [
  {
    degree: 'B.Tech – Computer Science and Engineering',
    institution: 'ACE Engineering College, Hyderabad',
    period: '2023 – 2027',
    detail: 'CGPA: 8.3',
  },
  {
    degree: 'Intermediate – MPC',
    institution: 'Bhashyam IIT/JEE Junior College',
    period: '2021 – 2023',
    detail: 'Percentage: 92.9%',
  },
  {
    degree: 'SSC',
    institution: 'M.V.R.S. Viveka High School',
    detail: 'Percentage: 98%',
  },
]

export const aboutFacts = [
  { label: 'Education', value: 'B.Tech in Computer Science and Engineering' },
  { label: 'College', value: 'ACE Engineering College, Hyderabad' },
  { label: 'Expected graduation', value: '2027' },
  { label: 'CGPA', value: '8.3' },
]
