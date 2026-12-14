import { EXPERIENCES } from '../data/portfolio';

export function ExperienceTimeline() {
  return (
    <section id="experience" className="exp-section">
      <div className="wrap">
        <div className="eyebrow">
          <span className="eyebrow-num">03</span>
          <span>Experience</span>
        </div>
        <h2 className="section-h2">Where I&apos;ve worked</h2>

        <div className="exp-card">
          {EXPERIENCES.map((exp) => (
            <article key={`${exp.company}-${exp.duration}`} className="exp-row">
              <div className="exp-meta">
                <span className="exp-date">{exp.duration}</span>
                <span className={`exp-badge${exp.isCurrent ? ' exp-badge-current' : ''}`}>
                  {exp.badgeLabel}
                </span>
              </div>

              <div>
                <h3 className="exp-role">
                  {exp.role} <span className="exp-company">at {exp.company}</span>
                </h3>
                <p className="exp-desc">{exp.description}</p>

                {exp.sections && (
                  <div className="exp-subblocks">
                    {exp.sections.map((sub) => (
                      <div key={sub.title}>
                        <div className="exp-subblock-title">{sub.title}</div>
                        <ul className="exp-bullets">
                          {sub.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

                {exp.bullets && (
                  <ul className="exp-bullets" style={{ marginTop: '12px' }}>
                    {exp.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
