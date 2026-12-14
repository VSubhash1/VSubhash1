import { motion, useReducedMotion } from 'framer-motion';
import type { ProjectItem } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      className="prow"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <div className="prow-info">
        <div className="prow-tags">
          {project.categories.map((cat, idx) => (
            <span
              key={cat}
              className="tag-pop"
              style={{ background: project.tagColors[idx % project.tagColors.length] }}
            >
              {cat}
            </span>
          ))}
        </div>

        <h3 className="prow-title">{project.title}</h3>
        <p className="prow-tech">{project.technologies.join(' · ')}</p>
        <p className="prow-desc">{project.description}</p>

        <ul className="prow-achievements">
          {project.achievements.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <a
          href={project.linkUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="prow-link"
        >
          {project.linkLabel} →
        </a>
      </div>

      <div className="prow-visual" style={{ background: project.accentBg }}>
        <ProjectVisual visualType={project.visualType} />
      </div>
    </motion.article>
  );
}
