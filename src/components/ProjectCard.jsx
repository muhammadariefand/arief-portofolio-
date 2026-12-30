import { ArrowUpRight, Github } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ProjectCard({ project }) {
  const cover = project.images?.[0]?.src;
  return (
    <article className="project-card">
      <Link to={`/projects/${project.slug}`} className={`project-cover ${cover ? 'has-image' : 'cover-placeholder'}`}>
        {cover ? <img src={cover} alt={project.images[0].alt} /> : <div className="placeholder-art"><span>{project.name.slice(0, 2).toUpperCase()}</span><small>PROJECT PREVIEW</small></div>}
        <span className="cover-open"><ArrowUpRight size={18} /></span>
      </Link>
      <div className="project-card-body">
        <div className="project-meta"><span>{project.category}</span><span>{project.year}</span></div>
        <h3><Link to={`/projects/${project.slug}`}>{project.name}</Link></h3>
        <p className="project-subtitle">{project.subtitle}</p>
        <p className="project-description">{project.description}</p>
        <div className="tag-list">{project.technologies.slice(0, 4).map((tech) => <span className="tag" key={tech}>{tech}</span>)}</div>
        <div className="project-actions">
          <Link className="text-link" to={`/projects/${project.slug}`}>View case study <ArrowUpRight size={15} /></Link>
          <a className="icon-link" href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.name} GitHub`}><Github size={17}/></a>
        </div>
      </div>
    </article>
  );
}
