import { PROJECTS } from '../data/portfolio';
import { ProjectCard } from './ProjectCard';

export function SelectedWork() {
  return (
    <section id="work">
      <div className="wrap work-header">
        <div className="eyebrow">
          <span className="eyebrow-num">01</span>
          <span>Selected work</span>
        </div>
        <h2 className="section-h2">Projects I&apos;ve built</h2>
        <p className="section-sub">
          Exploring intelligent systems, machine learning and practical software engineering through
          hands-on projects.
        </p>
      </div>

      <div className="work-list">
        {PROJECTS.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
