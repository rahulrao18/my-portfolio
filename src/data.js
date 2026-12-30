import moneyManager from './assets/projects/money-manager.webp'
import raahi from './assets/projects/raahi.webp'
import weather from './assets/projects/weather.webp'
import expense from './assets/projects/expense.webp'
import qrCode from './assets/projects/qr-code.webp'
import moments from './assets/projects/moments.webp'

export const profile = {
  name: 'Rahul Rao',
  roles: ['Full Stack Developer', 'Backend Developer', 'NestJS • TypeScript • PostgreSQL • React'],
  tagline:
    'I build scalable B2B/CRM web applications — from normalized database design and REST APIs to polished React interfaces.',
  location: 'Raipur, India · Open to relocate & remote',
  email: 'rahulrao18022001@gmail.com',
  phone: '+91 88897 27287',
  linkedin: 'https://linkedin.com/in/rahul-rao-422903245',
  github: 'https://github.com/rahulrao18',
  cv: `${import.meta.env.BASE_URL}Rahul-Rao-CV.pdf`,
  summary: [
    'Full Stack Developer with 2+ years of experience building scalable B2B/CRM web applications using NestJS, Node.js, TypeScript, PostgreSQL and React.js.',
    'I own features end-to-end — from normalized relational database design and RESTful API architecture to AWS S3 cloud storage and React frontend integration. I was promoted from Software Development Intern to Full Stack Developer based on production delivery and system ownership.',
  ],
}

export const stats = [
  { value: 2, suffix: '+', label: 'Years experience' },
  { value: 9, suffix: '+', label: 'Core CRM modules' },
]

export const experience = {
  company: 'AUM Tech Labs',
  roles: [
    {
      title: 'Full Stack Developer',
      period: 'July 2025 – Present',
      summary: 'Architected and delivered end-to-end features across two applications: a 9+ module CRM platform (Leads, Opportunities, Forecasting, Credit Management, Timesheets) and a Java Spring Boot backend service.',
      facts: ['9+ CRM modules', '2 applications', 'AWS S3 uploads'],
      highlights: [
        { title: 'CRM & Backend Architecture', text: 'Modular REST APIs and services in NestJS (controllers, services, dependency injection, DTOs, validation), plus Spring Boot endpoints and business logic.' },
        { title: 'Database & Data Modeling', text: 'Normalized PostgreSQL schemas with TypeORM (foreign keys, constraints, enums, query optimization), and AWS S3 document workflows with metadata tracking.' },
        { title: 'API Contracts & Delivery', text: 'Standardized API contracts with Swagger/OpenAPI, speeding up frontend-backend integration and reducing QA turnaround time.' },
      ],
      tech: ['NestJS', 'TypeScript', 'React', 'Java Spring Boot', 'PostgreSQL', 'TypeORM', 'AWS S3', 'Swagger / OpenAPI'],
    },
    {
      title: 'Software Development Intern',
      period: 'November 2024 – June 2025',
      summary: 'Developed backend CRUD operations, business logic and REST endpoints for the Contacts, Companies and Tasks modules in NestJS and PostgreSQL.',
      highlights: [
        { title: 'Integration & Debugging', text: 'Integrated React.js UI components with backend APIs and resolved bugs across the frontend, TypeORM and database layers, earning a full-time conversion.' },
      ],
      tech: ['NestJS', 'PostgreSQL', 'TypeORM', 'React', 'REST APIs'],
    },
  ],
}

export const modules = [
  { icon: '🎯', name: 'Leads', tag: 'Pipeline', points: 'Capture • Qualify • Track', desc: 'Capture, qualify and track prospects.' },
  { icon: '💼', name: 'Opportunities', tag: 'Sales', points: 'Pipeline • Deal stages', desc: 'Pipeline and deal-stage management.' },
  { icon: '📈', name: 'Forecasting', tag: 'Revenue', points: 'Projections • Pipeline', desc: 'Revenue projections across the pipeline.' },
  { icon: '💳', name: 'Credit Management', tag: 'Finance', points: 'Credit limits • Tracking', desc: 'Client credit limits and tracking.' },
  { icon: '⏱️', name: 'Timesheets', tag: 'Operations', points: 'Time logs • Approvals', desc: 'Time logging and approvals.' },
  { icon: '👥', name: 'Contacts & Companies', tag: 'CRM Core', points: 'Accounts • People', desc: 'Relational account and people data.' },
  { icon: '✅', name: 'Tasks', tag: 'Productivity', points: 'Assignments • Follow-ups', desc: 'Assignments and follow-ups.' },
  { icon: '☁️', name: 'Document Management', tag: 'Storage', points: 'AWS S3 • Metadata', desc: 'AWS S3 uploads with Postgres metadata.' },
]

export const skills = [
  { group: 'Languages', items: ['TypeScript', 'JavaScript (ES6+)', 'SQL', 'Java'] },
  { group: 'Backend & APIs', items: ['NestJS', 'Node.js', 'Express.js', 'Spring Boot', 'RESTful APIs', 'Microservices Fundamentals', 'Swagger/OpenAPI'] },
  { group: 'Databases & ORM', items: ['PostgreSQL', 'TypeORM', 'Relational Database Design', 'Query Optimization'] },
  { group: 'Frontend', items: ['React.js', 'Tailwind CSS', 'HTML5', 'CSS3', 'Responsive UI Integration'] },
  { group: 'Core Practices', items: ['DTO Validation', 'class-validator', 'class-transformer', 'RBAC', 'End-to-End Debugging'] },
  { group: 'Cloud & Tools', items: ['AWS S3', 'Git', 'GitHub', 'Postman', 'Bruno', 'Linux'] },
]

export const education = [
  { degree: 'Master of Computer Application', school: 'Shri Shankaracharya Technical Campus', place: 'Durg, C.G', year: '2024' },
  { degree: 'Bachelor of Science (B.Sc)', school: 'Shri Shankaracharya Institute of Professional Studies', place: 'Raipur, C.G', year: '2022' },
]

export const projects = [
  {
    title: 'Money Manager',
    features: ['Secure sign-in', 'Credit & debit records'],
    desc: 'A personal finance app to track your credits and debits, with user accounts, secure sign-in and database-backed records.',
    tags: ['Next.js', 'Authentication', 'Database'],
    live: 'https://money-manager2-liard.vercel.app/login',
    image: moneyManager,
  },
  {
    title: 'Raahi – AI Chatbot',
    features: ['JWT auth', 'Context-aware chat'],
    desc: 'An AI assistant powered by Google Gemini, with email sign-up, JWT authentication and context-aware conversations.',
    tags: ['React', 'NestJS', 'MongoDB', 'Gemini API'],
    live: 'https://rahulrao18.github.io/ai-chatbot/',
    code: 'https://github.com/rahulrao18/ai-chatbot',
    image: raahi,
  },
  {
    title: 'Weather Forecast',
    features: ['Current conditions', 'Forecasts'],
    desc: 'A weather app to look up current conditions and forecasts for a location.',
    tags: ['Vite', 'Web App'],
    live: 'https://rahulrao18.github.io/weather-forecast/',
    code: 'https://github.com/rahulrao18/weather-forecast',
    image: weather,
  },
  {
    title: 'Expense Tracker',
    features: ['Income tracking', 'Expense tracking'],
    desc: 'Track your income and expenses and keep an eye on where your money goes.',
    tags: ['Vite', 'Web App'],
    live: 'https://rahulrao18.github.io/expense-tracker/',
    code: 'https://github.com/rahulrao18/expense-tracker',
    image: expense,
  },
  {
    title: 'QR Code Generator',
    features: ['Text or link', 'Instant output'],
    desc: 'Generate QR codes instantly from any text or link.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://rahulrao18.github.io/qr-code-gen/',
    code: 'https://github.com/rahulrao18/qr-code-gen',
    image: qrCode,
  },
  {
    title: 'My Moments',
    features: ['Personal memories'],
    desc: 'A personal web app to capture and revisit your favourite moments.',
    tags: ['Web App'],
    live: 'https://rahulrao18.github.io/My-Momentss/',
    code: 'https://github.com/rahulrao18/My-Momentss',
    image: moments,
  },
]
