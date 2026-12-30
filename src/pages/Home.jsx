import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin, Code2, Smartphone, Layers3, ExternalLink } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProjectCard from '../components/ProjectCard';
import { profile, skillGroups } from '../data/profile';
import { projects } from '../data/projects';
import { useScrollReveal } from '../hooks/useScrollReveal';

function SectionHeading({ eyebrow, title, description }) {
  return <div className="section-heading" data-reveal><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{description && <p>{description}</p>}</div>;
}

export default function Home() {
  useScrollReveal();
  const featuredProjects = projects.filter((project) => project.featured);
  const otherProjects = projects.filter((project) => !project.featured);
  return (
    <>
      <Navbar />
      <main id="top">
        <section className="hero shell" data-enter>
          <div className="hero-copy">
            <p className="hero-kicker">{profile.name.toUpperCase()}</p>
            <h1>Frontend &amp; mobile developer building web dashboards and apps.</h1>
            <p className="hero-role">D4 Software Engineering Technology · Universitas Gadjah Mada</p>
            <p className="hero-description">Fifth-semester student working with React, Tailwind CSS, Flutter, and REST APIs to build responsive interfaces, role-based dashboards, and mobile monitoring tools.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore projects <ArrowUpRight size={17} /></a>
              <a className="button button-secondary" href={profile.cv} target="_blank" rel="noreferrer">Download CV <ArrowDown size={16} /></a>
            </div>
            <div className="hero-socials">
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
              <a href={`mailto:${profile.email}`}><Mail size={17} /> Email</a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-code-panel">
              <div className="code-window-top"><span></span><span></span><span></span><small>arief.jsx</small></div>
              <div className="code-window-body">
                <p><b>01</b> <i>const</i> developer = {'{'}</p>
                <p><b>02</b> &nbsp; name: <em>'Arief'</em>,</p>
                <p><b>03</b> &nbsp; focus: <em>'Frontend'</em>,</p>
                <p><b>04</b> &nbsp; building: [</p>
                <p><b>05</b> &nbsp;&nbsp; <em>'Web Apps'</em>,</p>
                <p><b>06</b> &nbsp;&nbsp; <em>'Mobile Apps'</em></p>
                <p><b>07</b> &nbsp; ]</p>
                <p><b>08</b> {'}'}</p>
                <div className="code-cursor"></div>
              </div>
              <div className="code-window-footer"><span className="caption-dot" /> Available for internship opportunities</div>
            </div>
            <div className="hero-stamp">UGM<br /><span>SOFTWARE<br />ENGINEERING</span></div>
          </div>
          <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
        </section>

        <section id="about" className="section shell about-section">
          <SectionHeading eyebrow="ABOUT" title="A little about me" description="A software engineering student who enjoys building products across web and mobile." />
          <div className="about-grid">
            <div className="about-portrait" data-reveal style={{ '--reveal-delay': '60ms' }}><img src="/images/profile/arief-speaking.webp" alt="Arief speaking at a university event" /></div>
            <div className="about-main" data-reveal style={{ '--reveal-delay': '120ms' }}><p className="about-lead">I'm a fifth-semester Software Engineering Technology student at <strong>Universitas Gadjah Mada</strong>, interested in frontend development and mobile application engineering.</p><p>{profile.summary}</p><div className="education-inline"><div className="education-icon"><Layers3 size={20} /></div><div><strong>Universitas Gadjah Mada</strong><span>D4 Software Engineering Technology · 2024 — Present</span></div></div></div>
            <div className="about-facts" data-reveal style={{ '--reveal-delay': '180ms' }}><div className="fact-card"><span className="fact-number">01</span><Code2 size={21} /><strong>Web Interfaces</strong><p>Responsive layouts, dashboards, reusable components, and API integration.</p></div><div className="fact-card"><span className="fact-number">02</span><Smartphone size={21} /><strong>Mobile Applications</strong><p>Cross-platform and Android application development experience.</p></div><div className="fact-card"><span className="fact-number">03</span><Layers3 size={21} /><strong>Team Collaboration</strong><p>Working with shared repositories and collaborative project workflows.</p></div></div>
          </div>
        </section>

        <section id="skills" className="section section-muted">
          <div className="shell"><SectionHeading eyebrow="TOOLKIT" title="Technologies I work with" description="A collection of tools and technologies I have used in academic and collaborative projects." /><div className="skills-grid">{skillGroups.map((group, index) => <div className="skill-card" data-reveal style={{ '--reveal-delay': `${index * 70}ms` }} key={group.title}><div className="skill-card-top"><span>0{index + 1}</span><h3>{group.title}</h3></div><div className="tag-list">{group.items.map((item) => <span className="tag tag-large" key={item}>{item}</span>)}</div></div>)}</div></div>
        </section>

        <section id="projects" className="section shell">
          <SectionHeading eyebrow="SELECTED WORK" title="Projects I've worked on" description="A selection of collaborative and academic projects. Open a case study to explore the context, my contribution, and the tools involved." />
          <div className="projects-grid">{featuredProjects.map((project, index) => <div className="reveal-item" data-reveal style={{ '--reveal-delay': `${index * 80}ms` }} key={project.slug}><ProjectCard project={project} /></div>)}</div>
          <div className="other-projects-heading" data-reveal><div><span className="eyebrow">MORE PROJECTS</span><h3>Other things I've built</h3></div><span className="muted-note">Explore additional mobile and competition projects.</span></div>
          <div className="projects-grid projects-grid-compact">{otherProjects.map((project, index) => <div className="reveal-item" data-reveal style={{ '--reveal-delay': `${index * 80}ms` }} key={project.slug}><ProjectCard project={project} /></div>)}</div>
        </section>

        <section id="experience" className="section section-muted">
          <div className="shell"><SectionHeading eyebrow="EXPERIENCE" title="Learning by building together" description="Collaborative projects and competitions that helped me practice turning ideas into working products." /><div className="experience-list"><article className="experience-item" data-reveal style={{ '--reveal-delay': '40ms' }}><div className="experience-year">PROJECT TEAM</div><div className="experience-content"><h3>BroiLink — Smart Farming Platform</h3><p>Frontend Developer · Built interfaces for role-based dashboards, authentication, monitoring charts, forms, and API integration.</p><a className="text-link" href="https://github.com/muhammadariefand/broilink-fe" target="_blank" rel="noreferrer">View repository <ArrowUpRight size={15} /></a></div></article><article className="experience-item" data-reveal style={{ '--reveal-delay': '100ms' }}><div className="experience-year">PMLD-RSA</div><div className="experience-content"><h3>SI-POTA — IoT Water Tank Monitoring</h3><p>Mobile frontend contributor · Worked on the mobile monitoring experience for an automated water tank monitoring system.</p><a className="text-link" href="https://github.com/PMLD-RSA" target="_blank" rel="noreferrer">View organization <ArrowUpRight size={15} /></a></div></article><article className="experience-item" data-reveal style={{ '--reveal-delay': '160ms' }}><div className="experience-year">COMPETITION</div><div className="experience-content"><h3>BisnisCerdas</h3><p>Web development competition project focused on helping MSMEs understand financial health and manage basic financial operations.</p><a className="text-link" href="https://github.com/BAGUSAN-YANG-INI-2/bisnis-cerdas" target="_blank" rel="noreferrer">View repository <ArrowUpRight size={15} /></a></div></article><article className="experience-item" data-reveal style={{ '--reveal-delay': '220ms' }}><div className="experience-year">COMPETITION</div><div className="experience-content"><h3>Aplikasi PATJOL</h3><p>Android application project addressing harmful SMS content related to online gambling, illegal online loans, and phishing.</p><a className="text-link" href="https://github.com/muhammadariefand/aplikasi-patjol" target="_blank" rel="noreferrer">View repository <ArrowUpRight size={15} /></a></div></article></div></div>
        </section>

        <section id="contact" className="section shell contact-section">
          <div className="contact-card" data-reveal><div><span className="eyebrow">CONTACT</span><h2>Available for frontend &amp; mobile internships.</h2><p>Looking for a software engineering internship where I can contribute to web or mobile products and learn from an experienced team.</p><a className="button button-primary" href={`mailto:${profile.email}`}>Send me an email <ArrowUpRight size={17} /></a></div><div className="contact-details"><div><span>EMAIL</span><a href={`mailto:${profile.email}`}>{profile.email}</a></div><div><span>LOCATION</span><p><MapPin size={15} /> {profile.location}</p></div><div><span>ELSEWHERE</span><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ExternalLink size={14} /></a><a href={profile.github} target="_blank" rel="noreferrer">GitHub <ExternalLink size={14} /></a></div></div></div>
        </section>
      </main>
      <Footer />
    </>
  );
}
