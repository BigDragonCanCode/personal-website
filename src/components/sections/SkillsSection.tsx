import { useId } from 'react'
import { skillsSectionData } from '../../data/skills'
import type { SkillsSectionProps } from '../../types/skills'
import './SkillsSection.css'

export function SkillsSection({ data = skillsSectionData }: SkillsSectionProps) {
  const titleId = useId()

  return (
    <section className="skills-section section-block section-block--compact" aria-labelledby={titleId}>
      <div className="section-heading skills-section__heading">
        <h2 id={titleId} className="section-kicker">Technical Skills</h2>
      </div>

      <dl className="skills-section__list">
        {data.map((category) => (
          <div key={category.id} className="skills-section__row">
            <dt className="skills-section__label">{category.label}</dt>
            <dd className="skills-section__values">{category.skills.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
