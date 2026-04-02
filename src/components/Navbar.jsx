import { useState, useEffect } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';

const navLinks = [
  { label: 'About',       href: '#about' },
  { label: 'Skills',      href: '#skills' },
  { label: 'Projects',    href: '#projects' },
  { label: 'Job Tracker', href: '#jobtracker' },
  { label: 'Resume',      href: '#resume' },
  { label: 'Contact',     href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass border-b border-cyan-500/10 shadow-lg shadow-black/30' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        <a href="#hero" onClick={() => handleNavClick('#hero')} className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-indigo-600 flex items-center justify-center text-white font-bold text-sm font-display">N</div>
          <span className="font-display font-bold text-white text-lg tracking-tight">
            Nagaraj<span className="text-cyan-400">.dev</span>
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map(link => (
            <li key={link.label}>
              <button onClick={() => handleNavClick(link.href)}
                className="px-4 py-2 text-sm font-body text-slate-400 hover:text-cyan-400 transition-colors duration-200 rounded-lg hover:bg-cyan-400/5 tracking-wide">
                {link.label}
              </button>
            </li>
          ))}
          <li>
            <a href="/Nagarajan_M_Resume.pdf" download
              className="ml-2 px-4 py-2 rounded-lg btn-primary text-sm font-body font-medium text-white tracking-wide">
              Resume ↓
            </a>
          </li>
        </ul>

        <button className="md:hidden text-slate-300 hover:text-cyan-400 transition-colors" onClick={() => setOpen(!open)}>
          {open ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      <div className={`md:hidden glass border-t border-cyan-500/10 transition-all duration-300 ${open ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
        <ul className="flex flex-col px-6 py-4 gap-2">
          {navLinks.map(link => (
            <li key={link.label}>
              <button onClick={() => handleNavClick(link.href)}
                className="w-full text-left px-4 py-3 text-slate-300 hover:text-cyan-400 hover:bg-cyan-400/5 rounded-lg transition-colors">
                {link.label}
              </button>
            </li>
          ))}
          <li>
            <a href="/Nagarajan_M_Resume.pdf" download
              className="block w-full text-center px-4 py-3 rounded-lg btn-primary text-white font-medium mt-2">
              Download Resume
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
