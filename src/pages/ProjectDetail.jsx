import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Github, ExternalLink } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { projects } from '../data/projects';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  if (!project) return <><Navbar/><main id="top" className="shell not-found"><span className="eyebrow">404 / NOT FOUND</span><h1>Project not found.</h1><Link className="text-link" to="/">Back to homepage <ArrowUpRight size={16}/></Link></main><Footer/></>;
  return <><Navbar/><main id="top" className="shell detail-page"><Link to="/#projects" className="back-link"><ArrowLeft size={16}/> Back to projects</Link><header className="detail-header"><span className="eyebrow">PROJECT CASE STUDY / {project.category.toUpperCase()}</span><h1>{project.name}</h1><p className="detail-subtitle">{project.subtitle}</p><div className="detail-meta"><span>{project.role}</span><span>{project.year}</span></div></header><section className="detail-intro"><div><h2>Overview</h2><p>{project.description}</p></div><div className="detail-links"><a href={project.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub repository <ArrowUpRight size={15}/></a>{project.demo && <a href={project.demo} target="_blank" rel="noreferrer"><ExternalLink size={17}/> Live demo <ArrowUpRight size={15}/></a>}</div></section><section className="detail-content"><div><span className="eyebrow">MY CONTRIBUTION</span><h2>What I worked on</h2><ul className="contribution-list">{project.contribution.map((item) => <li key={item}>{item}</li>)}</ul></div><aside className="detail-tech"><span className="eyebrow">TECHNOLOGIES</span><h3>Tools & stack</h3><div className="tag-list">{project.technologies.map((tech) => <span className="tag" key={tech}>{tech}</span>)}</div></aside></section>{project.images.length > 0 && <section className="detail-gallery"><span className="eyebrow">PROJECT GALLERY</span><h2>Interface previews</h2><div className={project.slug === 'si-pota' ? 'gallery-mobile' : 'gallery-grid'}>{project.images.map((image) => <figure key={image.src}><img src={image.src} alt={image.alt}/><figcaption>{image.caption}</figcaption></figure>)}</div></section>}<div className="detail-bottom"><Link to="/" className="button button-secondary"><ArrowLeft size={16}/> Back to homepage</Link><a className="button button-primary" href={project.github} target="_blank" rel="noreferrer">Open repository <ArrowUpRight size={16}/></a></div></main><Footer/></>;
}
