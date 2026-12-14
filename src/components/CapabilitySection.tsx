import { CAPABILITIES } from '../data/portfolio';

export function CapabilitySection() {
  return (
    <div className="cap-grid">
      {CAPABILITIES.map((cap) => (
        <article key={cap.number} className="cap-card">
          <span className="cap-num">{cap.number}</span>
          <h3 className="cap-title">{cap.title}</h3>
          <p className="cap-desc">{cap.description}</p>
          <div className="tag-row">
            {cap.skills.map((skill) => (
              <span key={skill} className="tag">
                {skill}
              </span>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}
