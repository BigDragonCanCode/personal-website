import type { SkillCategory } from '../types/skills'

export const skillsSectionData: SkillCategory[] = [
  {
    id: 'languages',
    label: 'Languages',
    skills: ['Python', 'Java', 'C/C++', 'C#', 'TypeScript', 'JavaScript', 'SQL', 'R', 'Assembly', 'HTML/CSS'],
  },
  {
    id: 'frameworks',
    label: 'Frameworks & Libraries',
    skills: ['PyTorch', 'TensorFlow', 'NumPy', '.NET', 'Angular', 'React', 'Express', 'Prisma', 'Tailwind CSS', 'Tidyverse', 'R Shiny', 'OpenGL'],
  },
  {
    id: 'cloud-infrastructure',
    label: 'Cloud & Infrastructure',
    skills: [
      'AWS (ECS, EKS, DynamoDB, RDS)',
      'Kubernetes',
      'Docker',
      'Cloudflare',
      'Railway',
      'Vercel',
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    skills: ['MongoDB', 'CockroachDB', 'Oracle', 'MySQL'],
  },
  {
    id: 'tools',
    label: 'Developer Tools',
    skills: ['Git', 'GitHub Actions', 'Azure DevOps', 'Jira', 'Cypress', 'Mocha/Chai', 'GDB', 'Valgrind', 'Claude Code', 'Codex'],
  },
  {
    id: 'data-analytics',
    label: 'Data & Analytics',
    skills: ['Google Earth Engine', 'JupyterHub'],
  },
]
