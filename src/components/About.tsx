import { PROFILE } from '../data/portfolio';
import { CapabilitySection } from './CapabilitySection';
import { Tools } from './Tools';

export function About() {
  return (
    <section id="about" className="about-section">
      <div className="wrap">
        <div className="eyebrow">
          <span className="eyebrow-num">02</span>
          <span>About</span>
        </div>
        <h2 className="section-h2">An engineer who enjoys building things that work.</h2>

        <div className="about-intro-grid">
          <p className="about-lead">
            I&apos;m a Computer Science engineering student with hands-on experience across{' '}
            <span className="hl-yellow">machine learning</span>,{' '}
            <span className="hl-violet">cloud infrastructure</span> and software development.
          </p>

          <div className="about-copy">
            <p>
              My work spans training deep learning models, building NLP systems, developing backend
              APIs and contributing to AI-driven educational platforms.
            </p>
            <p>
              I enjoy understanding how systems work beneath the surface, experimenting with new
              technologies and turning technical ideas into usable products.
            </p>
            <p>
              Through internships, independent projects and hackathons, I&apos;ve developed an
              interest in building practical, scalable and intelligent software.
            </p>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              Download resume ↗
            </a>
          </div>
        </div>

        <CapabilitySection />
        <Tools />
      </div>
    </section>
  );
}
