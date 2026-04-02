import { useState, useEffect } from 'react';
import { FiDownload, FiArrowRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

const roles = ['Java Full Stack Developer', 'Spring Boot Engineer', 'Frontend Developer', 'Problem Solver'];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);
  const [charIdx, setCharIdx] = useState(0);

  useEffect(() => {
    const current = roles[roleIdx];
    if (typing) {
      if (charIdx < current.length) {
        const t = setTimeout(() => { setDisplayed(current.slice(0, charIdx + 1)); setCharIdx(c => c + 1); }, 70);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setTyping(false), 2000);
        return () => clearTimeout(t);
      }
    } else {
      if (charIdx > 0) {
        const t = setTimeout(() => { setDisplayed(current.slice(0, charIdx - 1)); setCharIdx(c => c - 1); }, 35);
        return () => clearTimeout(t);
      } else {
        setRoleIdx(i => (i + 1) % roles.length);
        setTyping(true);
      }
    }
  }, [typing, charIdx, roleIdx]);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="hero" className="relative min-h-screen flex items-center grid-bg overflow-hidden">
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-700/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full py-24 grid md:grid-cols-2 gap-12 items-center">
        {/* Left */}
        <div className="order-2 md:order-1">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-cyan-400/20 text-cyan-400 text-sm font-body mb-6">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Available for opportunities
          </div>

          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4">
            Hi, I'm <span className="text-gradient">Nagarajan</span>
          </h1>

          <div className="h-12 mb-4 flex items-center">
            <span className="font-display text-xl md:text-2xl text-slate-300 typing-cursor">{displayed}</span>
          </div>

          <p className="text-slate-400 font-body text-lg leading-relaxed mb-8 max-w-lg">
            Building scalable, user-friendly web applications with{' '}
            <span className="text-cyan-400 font-medium">Java</span>,{' '}
            <span className="text-indigo-400 font-medium">Spring Boot</span>, and{' '}
            <span className="text-violet-400 font-medium">React</span>.
            Fresher with a passion for clean code and great UX.
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <button onClick={() => scrollTo('projects')}
              className="flex items-center gap-2 px-6 py-3 rounded-xl btn-primary text-white font-body font-medium">
              View Projects <FiArrowRight />
            </button>
            <a href="/Nagarajan_M_Resume.pdf" download
              className="flex items-center gap-2 px-6 py-3 rounded-xl glass border border-cyan-400/20 text-cyan-400 font-body font-medium hover:bg-cyan-400/10 transition-all duration-300">
              <FiDownload /> Download Resume
            </a>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-slate-500 text-sm font-body">Connect with me</span>
            <div className="h-px w-8 bg-slate-600" />
            <div className="flex gap-3">
              <a href="https://github.com/Nagarajan-M11i/" target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg glass border border-slate-700/50 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400/30 transition-all duration-300">
                <FiGithub size={18} />
              </a>
              <a href="https://www.linkedin.com/in/nagarajan004" target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg glass border border-slate-700/50 flex items-center justify-center text-slate-400 hover:text-indigo-400 hover:border-indigo-400/30 transition-all duration-300">
                <FiLinkedin size={18} />
              </a>
              <a href="mailto:nagarajami004@gmail.com"
                className="w-10 h-10 rounded-lg glass border border-slate-700/50 flex items-center justify-center text-slate-400 hover:text-violet-400 hover:border-violet-400/30 transition-all duration-300">
                <FiMail size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Right – Photo */}
        <div className="order-1 md:order-2 flex justify-center md:justify-end">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-400 via-indigo-500 to-violet-600 blur-xl opacity-30 scale-110 animate-pulse-slow" />
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-navy-800 glow-cyan">
              <img src="/nagaraj.jpeg" alt="Nagaraj M" className="w-full h-full object-cover object-top" />
            </div>
            <div className="absolute -bottom-4 -left-4 glass border border-green-400/20 rounded-xl px-3 py-2 flex items-center gap-2 animate-float">
              <span className="text-green-400 text-lg">☕</span>
              <span className="text-white text-xs font-body font-medium">Java Dev</span>
            </div>
            <div className="absolute -top-4 -right-4 glass border border-green-400/20 rounded-xl px-3 py-2 flex items-center gap-2" style={{ animation: 'float 6s ease-in-out infinite 2s' }}>
              <span className="text-green-400 text-lg">🌱</span>
              <span className="text-white text-xs font-body font-medium">Spring Boot</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 text-xs font-body">
        <span>Scroll down</span>
        <div className="w-px h-12 bg-gradient-to-b from-slate-500 to-transparent" />
      </div>
    </section>
  );
}
