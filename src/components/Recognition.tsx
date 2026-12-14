import { AWARDS, CERTIFICATIONS, EDUCATION, PUBLICATION, RESPONSIBILITIES } from '../data/portfolio';

export function Recognition() {
  return (
    <section id="recognition" className="rec-section">
      <div className="wrap">
        <div className="eyebrow">
          <span className="eyebrow-num">04</span>
          <span>Recognition</span>
        </div>
        <h2 className="section-h2">Milestones and credentials</h2>

        <div className="rec-board">
          {/* Column 1: Awards */}
          <div className="rec-col">
            <span className="rec-col-label">Awards</span>
            <div className="rec-metric">2×</div>
            <p className="rec-item-desc" style={{ marginTop: '-10px' }}>
              National hackathon podium finishes
            </p>
            {AWARDS.map((award) => (
              <div key={award.title}>
                <h3 className="rec-item-title">{award.title}</h3>
                <div className="rec-item-meta">{award.date}</div>
                <p className="rec-item-desc">{award.description}</p>
              </div>
            ))}
          </div>

          {/* Column 2: Education */}
          <div className="rec-col">
            <span className="rec-col-label">Education</span>
            <div className="rec-metric">8.00</div>
            <p className="rec-item-desc" style={{ marginTop: '-10px' }}>
              B.Tech CSE CGPA / 10.0 at GITAM
            </p>
            {EDUCATION.map((edu) => (
              <div key={edu.degree}>
                <h3 className="rec-item-title">{edu.degree}</h3>
                <div className="rec-item-meta">
                  {edu.period} · {edu.score}
                </div>
                <p className="rec-item-desc">{edu.institution}</p>
              </div>
            ))}
          </div>

          {/* Column 3: Certifications */}
          <div className="rec-col">
            <span className="rec-col-label">Certifications</span>
            <div className="rec-metric">5</div>
            <p className="rec-item-desc" style={{ marginTop: '-10px' }}>
              Cloud, ML, ServiceNow &amp; testing credentials
            </p>
            <ul className="rec-list">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert}>{cert}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Research Publication & Positions of Responsibility */}
        <div className="rec-secondary-grid">
          <article className="rec-card">
            <span className="rec-col-label">Research Publication</span>
            <h3 className="rec-item-title">&ldquo;{PUBLICATION.title}&rdquo;</h3>
            <div className="rec-item-meta">{PUBLICATION.venue}</div>
            <a
              href={PUBLICATION.doi}
              target="_blank"
              rel="noopener noreferrer"
              className="doi-link"
            >
              DOI: {PUBLICATION.doi} ↗
            </a>
          </article>

          <article className="rec-card">
            <span className="rec-col-label">Positions of Responsibility</span>
            {RESPONSIBILITIES.map((item) => (
              <div key={item.role}>
                <h3 className="rec-item-title">{item.role}</h3>
                <div className="rec-item-meta">{item.date}</div>
                <p className="rec-item-desc">{item.description}</p>
              </div>
            ))}
          </article>
        </div>
      </div>
    </section>
  );
}
