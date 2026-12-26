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
      points: [
        'Architected and delivered end-to-end features across two applications — a 9+ module CRM platform (Leads, Opportunities, Forecasting, Credit Management, Timesheets) built with NestJS, TypeScript and React.js, and a backend service built with Java Spring Boot.',
        'Designed normalized relational schemas and complex data models (foreign keys, constraints, enums, query optimization) across PostgreSQL with TypeORM for the NestJS system, plus relational persistence for the Spring Boot project.',
        'Engineered secure file upload and document management workflows integrating AWS S3 with database metadata tracking, streamlining file handling across client accounts.',
        'Built modular, maintainable REST APIs and backend services using NestJS (Controllers, Services, Dependency Injection, DTOs, class-validator, class-transformer) alongside Java Spring Boot endpoints and business logic.',
        'Standardized API contracts and streamlined cross-team delivery using Swagger/OpenAPI documentation, accelerating frontend-backend integration and reducing QA turnaround time.',
      ],
    },
    {
      title: 'Software Development Intern',
      period: 'November 2024 – June 2025',
      points: [
        'Developed backend CRUD operations, business logic and REST endpoints for Contacts, Companies and Tasks modules in NestJS and PostgreSQL.',
        'Integrated React.js UI components with backend APIs and resolved cross-layer bugs across frontend, TypeORM and database layers — earning a full-time conversion.',
      ],
    },
  ],
}

export const modules = [
  { icon: '🎯', name: 'Leads', desc: 'Capture, qualify and track prospects.' },
  { icon: '💼', name: 'Opportunities', desc: 'Pipeline and deal-stage management.' },
  { icon: '📈', name: 'Forecasting', desc: 'Revenue projections across the pipeline.' },
  { icon: '💳', name: 'Credit Management', desc: 'Client credit limits and tracking.' },
  { icon: '⏱️', name: 'Timesheets', desc: 'Time logging and approvals.' },
  { icon: '👥', name: 'Contacts & Companies', desc: 'Relational account and people data.' },
  { icon: '✅', name: 'Tasks', desc: 'Assignments and follow-ups.' },
  { icon: '☁️', name: 'Document Management', desc: 'AWS S3 uploads with Postgres metadata.' },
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
    desc: 'A personal finance app to track your credits and debits, with user accounts, secure sign-in and database-backed records.',
    tags: ['Next.js', 'Authentication', 'Database'],
    live: 'https://money-manager2-liard.vercel.app/login',
    gradient: 'from-amber-500/40 to-emerald-600/40',
    icon: '💰',
  },
  {
    title: 'Raahi – AI Chatbot',
    desc: 'An AI assistant powered by Google Gemini, with email sign-up, JWT authentication and context-aware conversations.',
    tags: ['React', 'NestJS', 'MongoDB', 'Gemini API'],
    live: 'https://rahulrao18.github.io/ai-chatbot/',
    code: 'https://github.com/rahulrao18/ai-chatbot',
    gradient: 'from-teal-500/40 to-cyan-600/40',
    icon: '🤖',
  },
  {
    title: 'Weather Forecast',
    desc: 'A weather app to look up current conditions and forecasts for a location.',
    tags: ['Vite', 'Web App'],
    live: 'https://rahulrao18.github.io/weather-forecast/',
    code: 'https://github.com/rahulrao18/weather-forecast',
    gradient: 'from-sky-500/40 to-indigo-600/40',
    icon: '🌦️',
  },
  {
    title: 'Expense Tracker',
    desc: 'Track your income and expenses and keep an eye on where your money goes.',
    tags: ['Vite', 'Web App'],
    live: 'https://rahulrao18.github.io/expense-tracker/',
    code: 'https://github.com/rahulrao18/expense-tracker',
    gradient: 'from-emerald-500/40 to-teal-600/40',
    icon: '💸',
  },
  {
    title: 'QR Code Generator',
    desc: 'Generate QR codes instantly from any text or link.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://rahulrao18.github.io/qr-code-gen/',
    code: 'https://github.com/rahulrao18/qr-code-gen',
    gradient: 'from-fuchsia-500/40 to-purple-600/40',
    icon: '🔳',
  },
  {
    title: 'My Moments',
    desc: 'A personal web app to capture and revisit your favourite moments.',
    tags: ['Web App'],
    live: 'https://rahulrao18.github.io/My-Momentss/',
    code: 'https://github.com/rahulrao18/My-Momentss',
    gradient: 'from-rose-500/40 to-orange-500/40',
    icon: '📸',
  },
]
