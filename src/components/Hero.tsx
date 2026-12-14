import { motion, useReducedMotion } from 'framer-motion';
import { PROFILE } from '../data/portfolio';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="top" className="hero">
      <div className="wrap hero-grid">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <p className="hero-intro">
            Hi, I&apos;m Subhash, a developer based in Visakhapatnam, India.
          </p>

          <h1 className="hero-h1">
            I build <span className="hl-yellow">intelligent</span>
            <br />
            systems and <span className="hl-violet">digital</span>
            <br />
            products.
          </h1>

          <p className="hero-sub">
            Computer Science engineer working across AI/ML, cloud infrastructure and full-stack
            development. From training machine learning models to building applications and
            intelligent learning platforms, I enjoy turning complex problems into practical
            software.
          </p>

          <div className="hero-actions">
            <a href="#work" className="btn btn-lg btn-yellow">
              Explore my work ↓
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-lg"
            >
              Download resume ↗
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-card-wrap"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <div className="hero-card" aria-label="Profile overview card">
            <div className="hero-card-grid" aria-hidden="true" />

            <span className="hero-float-pill pill-tl">AI &amp; Machine Learning</span>
            <span className="hero-float-pill pill-tr">Cloud Infrastructure</span>
            <span className="hero-float-pill pill-bl">Full-Stack Dev</span>
            <span className="hero-float-pill pill-br">Generative AI</span>

            <div className="hero-placeholder-center">
              <div className="hero-monogram-lg" aria-hidden="true">
                SV
              </div>
              <span className="hero-placeholder-caption">
                Portrait placeholder · {PROFILE.location}
              </span>
            </div>

            <div className="availability-pill">
              <span className="status-dot" aria-hidden="true" />
              <span>{PROFILE.availability}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
