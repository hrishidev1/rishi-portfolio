import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data/projects';
import ProjectArt from '../components/ProjectArt';
import Reveal from '../components/Reveal';

export default function Projects({ onOpenProject }) {
  return (
    <section id="systems" className="shell chapter">
      <Reveal>
        <div className="eyebrow">02 / Portfolio</div>
        <h2 className="display">
          Selected <em>work.</em>
        </h2>
      </Reveal>
      {projects.slice(0, 3).map((project) => (
        <Reveal key={project.slug} className="feature">
          <button
            className="showcase"
            aria-label={'Open ' + project.title + ' overview'}
            onClick={() => onOpenProject(project.slug)}
          >
            <ProjectArt slug={project.slug} />
          </button>
          <div className="description">
            <div className="eyebrow">
              {project.category} <span> / </span> {project.status}
            </div>
            <h3 id={project.slug}>{project.title}</h3>
            <p className="copy">{project.oneLiner}</p>
            <ul className="tags">
              {project.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
            <button
              className="link-btn"
              onClick={() => onOpenProject(project.slug)}
              aria-label={'Read about ' + project.title}
            >
              Read the story <ArrowUpRight size={17} />
            </button>
          </div>
        </Reveal>
      ))}
    </section>
  );
}
