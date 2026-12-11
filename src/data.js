export const profile = {
  name: 'Rahul Rao',
  roles: ['Full Stack Developer', 'Backend Engineer', 'NestJS • TypeScript • PostgreSQL'],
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
  { value: 1, suffix: '', label: 'Intern → Full-time promotion' },
]

export const experience = {
  company: 'AUM Tech Labs',
  roles: [
    {
      title: 'Full Stack Developer',
      period: 'July 2025 – Present',
      points: [
        'Architected and delivered end-to-end features across 9+ core CRM modules — including Leads, Opportunities, Forecasting, Credit Management and Timesheets — using NestJS, TypeScript and React.js.',
        'Designed normalized PostgreSQL schemas and complex relational models with TypeORM (foreign keys, constraints, enums, query optimization) for high data integrity across multi-module workflows.',
        'Engineered secure file upload and document management workflows integrating AWS S3 with PostgreSQL metadata tracking.',
        'Built modular REST APIs with NestJS Controllers, Services, Dependency Injection and strict payload validation (DTOs, class-validator, class-transformer).',
        'Maintained comprehensive Swagger/OpenAPI documentation, accelerating frontend-backend integration and reducing QA turnaround time.',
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
  { group: 'Backend & APIs', items: ['NestJS', 'Node.js', 'Express.js', 'RESTful APIs', 'Microservices', 'Swagger/OpenAPI'] },
  { group: 'Databases & ORM', items: ['PostgreSQL', 'TypeORM', 'Database Design', 'Query Optimization'] },
  { group: 'Frontend', items: ['React.js', 'Tailwind CSS', 'HTML5', 'CSS3', 'Responsive UI'] },
  { group: 'Core Practices', items: ['DTO Validation', 'class-validator', 'RBAC', 'End-to-End Debugging'] },
  { group: 'Cloud & Tools', items: ['AWS S3', 'Git', 'GitHub', 'Postman', 'Bruno', 'Linux'] },
]

export const education = [
  { degree: 'Master of Computer Application', school: 'Shri Shankaracharya Technical Campus', place: 'Durg, C.G', year: '2024' },
  { degree: 'Bachelor of Science (B.Sc)', school: 'Shri Shankaracharya Institute of Professional Studies', place: 'Raipur, C.G', year: '2022' },
]

export const projects = [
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
