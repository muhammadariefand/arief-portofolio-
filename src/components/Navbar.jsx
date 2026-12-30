import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const links = [
  { label: 'About', href: '/#about' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Contact', href: '/#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="nav shell" aria-label="Main navigation">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>AR<span>.</span></Link>
        <div id="main-nav-links" className={`nav-links ${open ? 'is-open' : ''}`}>
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
          ))}
          <a className="nav-resume" href="/documents/cv-arief.pdf" target="_blank" rel="noreferrer">Resume <ArrowUpRight size={14} /></a>
        </div>
        <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={open} aria-controls="main-nav-links" onClick={() => setOpen(!open)}>
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>
    </header>
  );
}
