import { TICKER_SKILLS } from '../data/portfolio';

export function SkillsTicker() {
  return (
    <div className="ticker-band" role="region" aria-label="Core technical skills">
      <div className="ticker-track">
        {[0, 1].map((dupIndex) => (
          <div
            key={dupIndex}
            className="ticker-group"
            aria-hidden={dupIndex === 1 ? true : undefined}
          >
            {TICKER_SKILLS.map((skill) => (
              <span key={`${dupIndex}-${skill}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '24px' }}>
                <span className="ticker-item">{skill}</span>
                <span className="ticker-sep" aria-hidden="true">
                  ✦
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
