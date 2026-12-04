import { FaAws, FaJava } from 'react-icons/fa'
import { GrOracle } from 'react-icons/gr'
import { SiAngular, SiC, SiChai, SiClaude, SiCloudflare, SiCockroachlabs, SiCplusplus, SiCypress, SiDocker, SiDotnet, SiExpress, SiGit, SiGithubactions, SiGoogleearthengine, SiHtml5, SiJavascript, SiJira, SiJupyter, SiKubernetes, SiMocha, SiMongodb, SiMysql, SiNumpy, SiOpenai, SiOpengl, SiPrisma, SiPython, SiPytorch, SiR, SiRailway, SiReact, SiSharp, SiTailwindcss, SiTensorflow, SiTidyverse, SiTypescript, SiVercel } from 'react-icons/si'
import { TbAssembly, TbSql } from 'react-icons/tb'
import { VscAzureDevops } from 'react-icons/vsc'
import type {
  ExpandableWallParentSkill,
  IconReadySkill,
  MissingIconSkill,
  ResumeSkill,
  ResumeSkillSource,
  SkillCategory,
  SkillCollection,
  SkillsSectionData,
  WallChildSkill,
  WallChildSkillsByParentId,
} from '../types/skills'

export const skillCategories: SkillCategory[] = [
  {
    "id": "languages",
    "label": "Languages",
    "sourceLabel": "Languages"
  },
  {
    "id": "frameworks",
    "label": "Frameworks & Libraries",
    "sourceLabel": "Frameworks & Libraries"
  },
  {
    "id": "cloud-infrastructure",
    "label": "Cloud & Infrastructure",
    "sourceLabel": "Cloud & Infrastructure"
  },
  {
    "id": "databases",
    "label": "Databases",
    "sourceLabel": "Databases"
  },
  {
    "id": "tools",
    "label": "Developer Tools",
    "sourceLabel": "Developer Tools"
  },
  {
    "id": "data-analytics",
    "label": "Data & Analytics",
    "sourceLabel": "Data & Analytics"
  }
]

export const resumeTechnicalSkillsSource: ResumeSkillSource = {
  "languages": [
    "Python",
    "Java",
    "C/C++",
    "C#",
    "TypeScript",
    "JavaScript",
    "SQL",
    "R",
    "Assembly",
    "HTML/CSS"
  ],
  "frameworks": [
    "PyTorch",
    "TensorFlow",
    "NumPy",
    ".NET",
    "Angular",
    "React",
    "Express",
    "Prisma",
    "Tailwind CSS",
    "Tidyverse",
    "R Shiny",
    "OpenGL"
  ],
  "cloud-infrastructure": [
    "AWS (ECS, EKS, DynamoDB, RDS)",
    "Kubernetes",
    "Docker",
    "Cloudflare",
    "Railway",
    "Vercel"
  ],
  "databases": [
    "MongoDB",
    "CockroachDB",
    "Oracle",
    "MySQL"
  ],
  "tools": [
    "Git",
    "GitHub Actions",
    "Azure DevOps",
    "Jira",
    "Cypress",
    "Mocha/Chai",
    "GDB",
    "Valgrind",
    "Claude Code",
    "Codex"
  ],
  "data-analytics": [
    "Google Earth Engine",
    "JupyterHub"
  ]
}

export const resumeSkills: ResumeSkill[] = [
  {
    id: 'python',
    sourceLabel: 'Python',
    canonicalName: 'Python',
    category: 'languages',
    icon: SiPython,
    iconStatus: 'ready',
    iconMatch: 'exact',
    childSkillIds: ["pytorch", "tensorflow", "numpy"],
  },
  {
    id: 'java',
    sourceLabel: 'Java',
    canonicalName: 'Java',
    category: 'languages',
    icon: FaJava,
    iconStatus: 'ready',
    iconMatch: 'exact',
  },
  {
    id: 'c',
    sourceLabel: 'C/C++',
    canonicalName: 'C',
    category: 'languages',
    icon: SiC,
    iconStatus: 'ready',
    iconMatch: 'exact',
  },
  {
    id: 'c-plus-plus',
    sourceLabel: 'C/C++',
    canonicalName: 'C++',
    category: 'languages',
    icon: SiCplusplus,
    iconStatus: 'ready',
    iconMatch: 'exact',
  },
  {
    id: 'c-sharp',
    sourceLabel: 'C#',
    canonicalName: 'C#',
    category: 'languages',
    icon: SiSharp,
    iconStatus: 'ready',
    iconMatch: 'exact',
    childSkillIds: ["dotnet"],
  },
  {
    id: 'typescript',
    sourceLabel: 'TypeScript',
    canonicalName: 'TypeScript',
    category: 'languages',
    icon: SiTypescript,
    iconStatus: 'ready',
    iconMatch: 'exact',
    childSkillIds: ["angular", "react", "express", "prisma"],
  },
  {
    id: 'javascript',
    sourceLabel: 'JavaScript',
    canonicalName: 'JavaScript',
    category: 'languages',
    icon: SiJavascript,
    iconStatus: 'ready',
    iconMatch: 'exact',
  },
  {
    id: 'sql',
    sourceLabel: 'SQL',
    canonicalName: 'SQL',
    category: 'languages',
    icon: TbSql,
    iconStatus: 'ready',
    iconMatch: 'proxy',
  },
  {
    id: 'r',
    sourceLabel: 'R',
    canonicalName: 'R',
    category: 'languages',
    icon: SiR,
    iconStatus: 'ready',
    iconMatch: 'exact',
    childSkillIds: ["tidyverse", "r-shiny"],
  },
  {
    id: 'assembly',
    sourceLabel: 'Assembly',
    canonicalName: 'Assembly',
    category: 'languages',
    icon: TbAssembly,
    iconStatus: 'ready',
    iconMatch: 'proxy',
  },
  {
    id: 'html',
    sourceLabel: 'HTML/CSS',
    canonicalName: 'HTML/CSS',
    category: 'languages',
    icon: SiHtml5,
    iconStatus: 'ready',
    iconMatch: 'exact',
  },
  {
    id: 'pytorch',
    sourceLabel: 'PyTorch',
    canonicalName: 'PyTorch',
    category: 'frameworks',
    icon: SiPytorch,
    iconStatus: 'ready',
    iconMatch: 'exact',
    parentSkillId: 'python',
    wallOnly: true,
  },
  {
    id: 'tensorflow',
    sourceLabel: 'TensorFlow',
    canonicalName: 'TensorFlow',
    category: 'frameworks',
    icon: SiTensorflow,
    iconStatus: 'ready',
    iconMatch: 'exact',
    parentSkillId: 'python',
    wallOnly: true,
  },
  {
    id: 'numpy',
    sourceLabel: 'NumPy',
    canonicalName: 'NumPy',
    category: 'frameworks',
    icon: SiNumpy,
    iconStatus: 'ready',
    iconMatch: 'exact',
    parentSkillId: 'python',
    wallOnly: true,
  },
  {
    id: 'dotnet',
    sourceLabel: '.NET',
    canonicalName: '.NET',
    category: 'frameworks',
    icon: SiDotnet,
    iconStatus: 'ready',
    iconMatch: 'exact',
    parentSkillId: 'c-sharp',
    wallOnly: true,
  },
  {
    id: 'angular',
    sourceLabel: 'Angular',
    canonicalName: 'Angular',
    category: 'frameworks',
    icon: SiAngular,
    iconStatus: 'ready',
    iconMatch: 'exact',
    parentSkillId: 'typescript',
    wallOnly: true,
  },
  {
    id: 'react',
    sourceLabel: 'React',
    canonicalName: 'React',
    category: 'frameworks',
    icon: SiReact,
    iconStatus: 'ready',
    iconMatch: 'exact',
    parentSkillId: 'typescript',
    wallOnly: true,
  },
  {
    id: 'express',
    sourceLabel: 'Express',
    canonicalName: 'Express',
    category: 'frameworks',
    icon: SiExpress,
    iconStatus: 'ready',
    iconMatch: 'exact',
    parentSkillId: 'typescript',
    wallOnly: true,
  },
  {
    id: 'prisma',
    sourceLabel: 'Prisma',
    canonicalName: 'Prisma',
    category: 'frameworks',
    icon: SiPrisma,
    iconStatus: 'ready',
    iconMatch: 'exact',
    parentSkillId: 'typescript',
    wallOnly: true,
  },
  {
    id: 'tailwind-css',
    sourceLabel: 'Tailwind CSS',
    canonicalName: 'Tailwind CSS',
    category: 'frameworks',
    icon: SiTailwindcss,
    iconStatus: 'ready',
    iconMatch: 'exact',
  },
  {
    id: 'tidyverse',
    sourceLabel: 'Tidyverse',
    canonicalName: 'Tidyverse',
    category: 'frameworks',
    icon: SiTidyverse,
    iconStatus: 'ready',
    iconMatch: 'exact',
    parentSkillId: 'r',
    wallOnly: true,
  },
  {
    id: 'r-shiny',
    sourceLabel: 'R Shiny',
    canonicalName: 'R Shiny',
    category: 'frameworks',
    icon: null,
    iconStatus: 'missing',
    iconMatch: 'missing',
    parentSkillId: 'r',
    wallOnly: true,
  },
  {
    id: 'opengl',
    sourceLabel: 'OpenGL',
    canonicalName: 'OpenGL',
    category: 'frameworks',
    icon: SiOpengl,
    iconStatus: 'ready',
    iconMatch: 'exact',
  },
  {
    id: 'aws',
    sourceLabel: 'AWS (ECS, EKS, DynamoDB, RDS)',
    canonicalName: 'AWS (ECS, EKS, DynamoDB, RDS)',
    category: 'cloud-infrastructure',
    icon: FaAws,
    iconStatus: 'ready',
    iconMatch: 'exact',
  },
  {
    id: 'kubernetes',
    sourceLabel: 'Kubernetes',
    canonicalName: 'Kubernetes',
    category: 'cloud-infrastructure',
    icon: SiKubernetes,
    iconStatus: 'ready',
    iconMatch: 'exact',
  },
  {
    id: 'docker',
    sourceLabel: 'Docker',
    canonicalName: 'Docker',
    category: 'cloud-infrastructure',
    icon: SiDocker,
    iconStatus: 'ready',
    iconMatch: 'exact',
  },
  {
    id: 'cloudflare',
    sourceLabel: 'Cloudflare',
    canonicalName: 'Cloudflare',
    category: 'cloud-infrastructure',
    icon: SiCloudflare,
    iconStatus: 'ready',
    iconMatch: 'exact',
  },
  {
    id: 'railway',
    sourceLabel: 'Railway',
    canonicalName: 'Railway',
    category: 'cloud-infrastructure',
    icon: SiRailway,
    iconStatus: 'ready',
    iconMatch: 'exact',
  },
  {
    id: 'vercel',
    sourceLabel: 'Vercel',
    canonicalName: 'Vercel',
    category: 'cloud-infrastructure',
    icon: SiVercel,
    iconStatus: 'ready',
    iconMatch: 'exact',
  },
  {
    id: 'mongodb',
    sourceLabel: 'MongoDB',
    canonicalName: 'MongoDB',
    category: 'databases',
    icon: SiMongodb,
    iconStatus: 'ready',
    iconMatch: 'exact',
  },
  {
    id: 'cockroachdb',
    sourceLabel: 'CockroachDB',
    canonicalName: 'CockroachDB',
    category: 'databases',
    icon: SiCockroachlabs,
    iconStatus: 'ready',
    iconMatch: 'proxy',
  },
  {
    id: 'oracle',
    sourceLabel: 'Oracle',
    canonicalName: 'Oracle',
    category: 'databases',
    icon: GrOracle,
    iconStatus: 'ready',
    iconMatch: 'proxy',
  },
  {
    id: 'mysql',
    sourceLabel: 'MySQL',
    canonicalName: 'MySQL',
    category: 'databases',
    icon: SiMysql,
    iconStatus: 'ready',
    iconMatch: 'exact',
  },
  {
    id: 'git',
    sourceLabel: 'Git',
    canonicalName: 'Git',
    category: 'tools',
    icon: SiGit,
    iconStatus: 'ready',
    iconMatch: 'exact',
  },
  {
    id: 'github-actions',
    sourceLabel: 'GitHub Actions',
    canonicalName: 'GitHub Actions',
    category: 'tools',
    icon: SiGithubactions,
    iconStatus: 'ready',
    iconMatch: 'exact',
  },
  {
    id: 'azure-devops',
    sourceLabel: 'Azure DevOps',
    canonicalName: 'Azure DevOps',
    category: 'tools',
    icon: VscAzureDevops,
    iconStatus: 'ready',
    iconMatch: 'exact',
  },
  {
    id: 'jira',
    sourceLabel: 'Jira',
    canonicalName: 'Jira',
    category: 'tools',
    icon: SiJira,
    iconStatus: 'ready',
    iconMatch: 'exact',
  },
  {
    id: 'cypress',
    sourceLabel: 'Cypress',
    canonicalName: 'Cypress',
    category: 'tools',
    icon: SiCypress,
    iconStatus: 'ready',
    iconMatch: 'exact',
  },
  {
    id: 'mocha',
    sourceLabel: 'Mocha/Chai',
    canonicalName: 'Mocha',
    category: 'tools',
    icon: SiMocha,
    iconStatus: 'ready',
    iconMatch: 'exact',
  },
  {
    id: 'chai',
    sourceLabel: 'Mocha/Chai',
    canonicalName: 'Chai',
    category: 'tools',
    icon: SiChai,
    iconStatus: 'ready',
    iconMatch: 'exact',
  },
  {
    id: 'gdb',
    sourceLabel: 'GDB',
    canonicalName: 'GDB',
    category: 'tools',
    icon: null,
    iconStatus: 'missing',
    iconMatch: 'missing',
  },
  {
    id: 'valgrind',
    sourceLabel: 'Valgrind',
    canonicalName: 'Valgrind',
    category: 'tools',
    icon: null,
    iconStatus: 'missing',
    iconMatch: 'missing',
  },
  {
    id: 'claude-code',
    sourceLabel: 'Claude Code',
    canonicalName: 'Claude Code',
    category: 'tools',
    icon: SiClaude,
    iconStatus: 'ready',
    iconMatch: 'proxy',
  },
  {
    id: 'codex',
    sourceLabel: 'Codex',
    canonicalName: 'Codex',
    category: 'tools',
    icon: SiOpenai,
    iconStatus: 'ready',
    iconMatch: 'proxy',
  },
  {
    id: 'google-earth-engine',
    sourceLabel: 'Google Earth Engine',
    canonicalName: 'Google Earth Engine',
    category: 'data-analytics',
    icon: SiGoogleearthengine,
    iconStatus: 'ready',
    iconMatch: 'exact',
  },
  {
    id: 'jupyterhub',
    sourceLabel: 'JupyterHub',
    canonicalName: 'JupyterHub',
    category: 'data-analytics',
    icon: SiJupyter,
    iconStatus: 'ready',
    iconMatch: 'proxy',
  },
]

export const skillsByCategory: SkillCollection[] = skillCategories.map((category) => ({
  category,
  skills: resumeSkills.filter((skill) => skill.category === category.id),
}))

export const skillsById = Object.fromEntries(
  resumeSkills.map((skill) => [skill.id, skill]),
) as Record<string, ResumeSkill>

export const iconReadySkills = resumeSkills.filter(
  (skill): skill is IconReadySkill => skill.iconStatus === 'ready',
)

export const globeSkills = resumeSkills.filter((skill) => !skill.wallOnly)

export const topLevelIconReadySkills = globeSkills.filter(
  (skill): skill is IconReadySkill => skill.iconStatus === 'ready',
)

export const missingIconSkills = resumeSkills.filter(
  (skill): skill is MissingIconSkill => skill.iconStatus === 'missing',
)

export const wallOnlyChildSkills = resumeSkills.filter(
  (skill): skill is WallChildSkill => skill.wallOnly === true && Boolean(skill.parentSkillId),
)

export const wallTopLevelSkills = resumeSkills.filter((skill) => !skill.wallOnly)

export const wallChildSkillsByParentId = wallOnlyChildSkills.reduce<WallChildSkillsByParentId>(
  (groups, skill) => {
    const parentId = skill.parentSkillId
    const existingChildren = groups[parentId] ?? []

    groups[parentId] = [...existingChildren, skill]
    return groups
  },
  {},
)

export const expandableWallParentSkills = wallTopLevelSkills.filter(
  (skill): skill is ExpandableWallParentSkill =>
    Array.isArray(skill.childSkillIds) && skill.childSkillIds.length > 0,
)

export const proxyIconSkills = resumeSkills.filter((skill) => skill.iconMatch === 'proxy')

export const skillsSectionData: SkillsSectionData = {
  allSkills: resumeSkills,
  iconReadySkills,
  missingIconSkills,
  globeSkills,
  wallTopLevelSkills,
  wallChildSkillsByParentId,
  expandableWallParentSkills,
}

export const normalizedSkillCount = resumeSkills.length

export const originalResumeSkillCount = Object.values(resumeTechnicalSkillsSource).reduce(
  (count, skills) => count + skills.length, 0,
)

export const resumeSkillSplits = [
  {
    sourceLabel: 'C/C++',
    normalizedSkillIds: ['c', 'c-plus-plus'],
  },
  {
    sourceLabel: 'Mocha/Chai',
    normalizedSkillIds: ['mocha', 'chai'],
  },
]
