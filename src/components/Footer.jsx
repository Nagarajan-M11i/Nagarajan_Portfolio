import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi';

export default function Footer() {
  const year = new Date().getFullYear();
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative py-12 border-t border-slate-800/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <button onClick={scrollToTop} className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-indigo-600 flex items-center justify-center text-white font-bold text-sm font-display">N</div>
            <div>
              <p className="font-display font-bold text-white leading-none">Nagaraj<span className="text-cyan-400">.dev</span></p>
              <p className="text-slate-500 text-xs font-body">Java Full Stack Developer</p>
            </div>
          </button>

          <div className="flex gap-3">
            <a href="https://github.com/Nagarajan-M11i/" target="_blank" rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl glass border border-slate-700/50 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400/30 transition-all duration-200">
              <FiGithub size={16} />
            </a>
            <a href="https://www.linkedin.com/in/nagarajan004" target="_blank" rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl glass border border-slate-700/50 flex items-center justify-center text-slate-400 hover:text-indigo-400 hover:border-indigo-400/30 transition-all duration-200">
              <FiLinkedin size={16} />
            </a>
            <a href="mailto:nagarajami004@gmail.com"
              className="w-10 h-10 rounded-xl glass border border-slate-700/50 flex items-center justify-center text-slate-400 hover:text-violet-400 hover:border-violet-400/30 transition-all duration-200">
              <FiMail size={16} />
            </a>
          </div>

          <p className="text-slate-500 text-sm font-body flex items-center gap-1">
            © {year} Nagarajan M. Built with <FiHeart className="text-red-400" size={12} /> using React
          </p>
        </div>
      </div>
    </footer>
  );
}
