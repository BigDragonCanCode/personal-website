export type SkillCategory = {
  id: string
  label: string
  skills: string[]
}

export type SkillsSectionProps = {
  data?: SkillCategory[]
}
