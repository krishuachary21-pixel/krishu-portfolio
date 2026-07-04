// src/data/portfolio.js

export const personalInfo = {
  name: 'Mr. Krishu Acharya',
  title: 'Frontend Developer',
  subtitles: ['Frontend Developer', 'React Developer', 'IT Graduate', 'MBA-IT Student'],
  email: 'krishuachary.21@gmail.com',
  phones: ['+977-9865010475', '+977-9829029369'],
  location: 'Kalika-2, Chitwan, Nepal',
  linkedin: 'https://linkedin.com/in/KrishuAcharya',
  github: '#', // placeholder
  intro:
    'I am an Information Technology graduate with practical experience in Frontend Development and a growing interest in Cyber Security and Digital Forensics. I enjoy building responsive web applications and continuously expanding my technical skills.',
  careerGoal:
    'A proactive Information Technology graduate with practical experience in frontend development. Passionate about Cyber Security, Digital Forensics, React Development and continuous learning.',
}

export const education = [
  {
    id: 1,
    degree: 'School Leaving Certificate (SLC)',
    institution: 'Sky Rider Higher Secondary English School',
    completed: '2016',
    gpa: '3.40',
  },
  {
    id: 2,
    degree: '+2 (NEB)',
    institution: 'Nepal Secondary School',
    completed: '2019',
    gpa: '2.90',
  },
  {
    id: 3,
    degree: 'Bachelor in Information Technology (BIT)',
    institution: 'Birendra Multiple Campus, Tribhuvan University',
    completed: '2024',
    gpa: '3.20',
  },
  {
    id: 4,
    degree: 'Master of Business Administration and Information Technology (MBA-IT)',
    institution: 'School of Management, Tribhuvan University',
    status: 'Running',
  },
]

export const skills = {
  Frontend: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Tailwind CSS'],
  Backend: ['Firebase', 'SQL'],
  'Mobile Development': ['Flutter'],
  Tools: ['Git', 'GitHub', 'Visual Studio Code', 'Google Workspace', 'Microsoft Office'],
  Design: ['Canva'],
  'Soft Skills': [
    'Leadership',
    'Communication',
    'Critical Thinking',
    'Creative Problem Solving',
    'Team Collaboration',
    'Time Management',
  ],
}

export const experience = [
  {
    company: 'Digital Yeti Pvt. Ltd.',
    role: 'Frontend Developer Intern',
    location: 'Bharatpur-10, Chitwan',
    start: '21 March 2024',
    end: '24 June 2024',
    responsibilities: [
      'Built UI Components',
      'Worked on live websites',
      'Collaborated with development team',
      'Followed Agile workflow',
      'Improved frontend development skills',
    ],
  },
]

export const projects = [
  {
    id: 1,
    name: 'Portfolio Website',
    description: 'A modern, responsive personal portfolio built with React and Tailwind CSS.',
    tech: ['React.js', 'Tailwind CSS', 'Framer Motion'],
    github: '#',
    live: '#',
  },
  {
    id: 2,
    name: 'E-Commerce UI',
    description: 'Clean e-commerce interface with product cards, filters, and responsive layout.',
    tech: ['React.js', 'CSS', 'JavaScript'],
    github: '#',
    live: '#',
  },
  {
    id: 3,
    name: 'Weather App',
    description: 'Weather dashboard with search, current conditions, and forecast display.',
    tech: ['JavaScript', 'API', 'CSS'],
    github: '#',
    live: '#',
  },
  {
    id: 4,
    name: 'Task Manager',
    description: 'Task management app with add, edit, delete, and status tracking features.',
    tech: ['React.js', 'Local Storage'],
    github: '#',
    live: '#',
  },
]

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]