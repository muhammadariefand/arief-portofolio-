import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-inner">
        <a className="brand" href="#top">AR<span>.</span></a>
        <p>Designed and built by {profile.name}.</p>
        <div className="social-links">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18} /></a>
        </div>
        <a className="back-top" href="#top">Back to top <ArrowUpRight size={15} /></a>
      </div>
      <div className="shell footer-bottom">© {new Date().getFullYear()} Muhammad Arief Andriansyah. All rights reserved.</div>
    </footer>
  );
}
