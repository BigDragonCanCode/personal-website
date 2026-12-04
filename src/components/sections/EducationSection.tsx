import './EducationSection.css'
export function EducationSection() {
  return (
    <section
      className="section-block section-block--compact"
      aria-labelledby="education-title"
    >
      <div className="section-heading section-heading--split">
        <div>
          <h2 id="education-title" className="section-kicker">Education</h2>
        </div>
      </div>

      <div className="education-row">
        <div>
          <h3>University of British Columbia</h3>
          <p className="education-subtitle">
            Bachelor of Science in Computer Science, AI Option
          </p>
          <p className="education-subtitle">Vancouver, BC</p>
          <p className="education-subtitle">
            Relevant Coursework: Machine Learning, Computer Vision, Computer Networking, Relational Databases
          </p>
        </div>
        <p className="education-detail">Sep 2022 - May 2028</p>
        <p className="education-detail">
          GPA: 3.86/4.00 (89%)<br />
          Dean&apos;s Honour List (two consecutive years)
        </p>
      </div>
    </section>
  )
}
