import type {
  ContactAction,
  ExperienceItem,
  Project,
  SectionLink,
} from '../types/sections'

export const sectionLinks: SectionLink[] = [
  { id: 'overview', label: 'Overview', short: 'OV', file: 'portfolio.tsx', tab: 'portfolio.tsx' },
  { id: 'skills', label: 'Skills', short: 'SK', file: 'skills.tsx', tab: 'skills.tsx' },
  { id: 'projects', label: 'Projects', short: 'PR', file: 'projects.tsx', tab: 'projects.tsx' },
  { id: 'experience', label: 'Experience', short: 'XP', file: 'experience.tsx', tab: 'experience.tsx' },
  { id: 'education', label: 'Education', short: 'ED', file: 'education.tsx', tab: 'education.tsx' },
]

export const contactActions: ContactAction[] = [
  { id: 'phone', label: 'Call 236-885-7777', href: 'tel:+12368857777' },
  {
    id: 'email',
    label: 'Email',
    href: 'mailto:zwang178@student.ubc.ca',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/ziqing-wang-99a6802ab/',
    external: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/BigDragonCanCode',
    external: true,
  },
]

export const experienceItems: ExperienceItem[] = [
  {
    company: 'SAP',
    role: 'Software Engineer',
    period: 'Sep 2026 - Present',
    points: [
      'Developing X.509 certificate-based authentication with automated allowlist validation to replace client-secret authentication and remove the need for manual client-secret rotation by administrators.',
      'Engineered full-stack features for SAP Concur App Center using TypeScript and React, coordinating changes across 6 interdependent frontend and backend repositories to support enterprise integrations.',
      'Implemented and troubleshot OAuth 2.0 authentication and authorization flows for client-facing integrations.',
      'Supported containerized application deployments on AWS ECS/EKS and data persistence using DynamoDB/RDS.',
    ],
  },
  {
    company: 'BC Centre for Disease Control',
    role: 'Research Assistant',
    period: 'May 2026 - Present',
    points: [
      'Reduced prediction RMSE by 61% (18 to 7) using Random Forest, leveraging 3,000+ cleaned training records spanning 2016–present to predict phycocyanin and cyanobacteria bloom intensity.',
      'Engineered 2 automated geospatial data pipelines with Google Earth Engine to retrieve and process satellite imagery for cyanobacteria monitoring across 84 lakes in British Columbia.',
      'Automated daily satellite acquisition monitoring via web scraping, triggering downstream processing and subscriber email notifications.',
      'Implemented GitHub Actions CI/CD to automate R Shiny dashboard deployments to Posit Connect.',
    ],
  },
  {
    company: 'IFS',
    role: 'Software Engineer',
    period: 'Sep 2025 - May 2026',
    points: [
      'Developed a reusable Angular and TypeScript UI component library, improving consistency and maintainability across enterprise applications.',
      'Delivered full-stack features spanning C# REST APIs, Prisma database schema updates, and frontend integration.',
      'Automated end-to-end testing with Azure DevOps CI/CD, eliminating manual demo validation before customer presentations; resolved flaky visual regression tests to improve test reliability.',
    ],
  },
  {
    company: 'CoChat',
    role: 'Lead Full-stack Developer',
    period: 'May 2025 - Sep 2025',
    points: [
      'Led end-to-end architecture and development of a full-stack MVP, translating requirements from the founding team and 200+ early customers into product features.',
      'Designed cloud infrastructure using Cloudflare R2, Vercel and Railway, and modeled relational schemas in CockroachDB for distributed SQL data persistence.',
    ],
  },
  {
    company: 'University of British Columbia',
    role: 'Teaching Assistant',
    period: 'Jan 2025 - May 2025',
    points: [
      'Delivered weekly tutorials and office hours supporting 100+ students in computer networking, including TCP/IP, UDP and VPNs.',
    ],
  },
]

export const projects: Project[] = [
  {
    name: 'Image Modifier',
    href: 'https://github.com/BigDragonCanCode/ImageModifier',
    period: 'Sep 2023 - Dec 2023',
    type: 'Image processing',
    stack: 'C++, GDB, Valgrind',
    summary: [
      'Implemented a tree-based image representation using spatial partitioning and linked data structures; developed rotation, scaling, flipping and watermarking operations while debugging dynamic memory usage.',
    ],
  },

  {
    name: 'agent-forge',
    type: 'AI workflow tooling',
    stack: 'Markdown, Agent skills, Agent workflows',
    summary: [
      'Built a reusable workflow for composing custom agent skills.',
      '`spec` skill turns rough ideas into staged Markdown plans with clear subagents to assign to.',
      '`implement` skill executes stage in the plan, updates checklists, and logs decisions to reduce black-box coding.',
    ],
    href: 'https://github.com/BigDragonCanCode/agent-forge',
  },
  {
    name: 'Diamond Cut Grades Machine Learning Project',
    type: 'Classification and data analysis',
    stack: 'R, Git, Tidyverse',
    summary: [
      'Tidied the dataset and selected predictors with box plots to balance accuracy and training time.',
      'Trained and compared two KNN classification models, reaching 72% accuracy on diamond cut grade prediction.',
      'Used GitHub for collaboration and co-authored a 1600-word report with plots.',
    ],
    href: 'https://github.com/rubydelang/sonar_data',
  },
  {
    name: 'UBC Course Navigator',
    type: 'Full-stack student tool',
    stack: 'TypeScript, React, Chart.js, Mocha, Chai',
    summary: [
      'Built a full-stack tool for querying UBC course data across multiple views.',
      'Lets students compare past averages by section, professor ratings, and other course details.',
    ],
  },
  {
    name: 'Concert Ticket Management Service',
    type: 'Database-backed service',
    stack: 'JavaScript, SQL, Oracle, Node.js, HTML',
    summary: [
      'Designed a concert and ticket management system with guided querying and reliable data operations.',
      'Modeled 8 databases and normalized them with 3NF for efficient storage.',
    ],
  },
  {
    name: 'Tic Tac Toe',
    type: 'Networked desktop game',
    stack: 'Python, pyFLTK, Socket',
    summary: [
      'Designed the class structure with a UML diagram to keep inheritance and interactions clear.',
      'Built a 3x3 pyFLTK game with socket-based real-time play for two players.',
      'Used TDD with black-box and white-box testing to improve reliability.',
    ],
    href: 'https://github.com/BigDragonCanCode/TicTacToe',
  },
]

export const strengths = [
  'Frontend engineering with strong UI judgment',
  'Design systems and reusable component architecture',
  'TypeScript across product, tooling, and integration work',
  'Systems, networking, and database fundamentals from UBC CS',
]
