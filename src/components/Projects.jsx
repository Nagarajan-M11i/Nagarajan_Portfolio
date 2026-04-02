import { FiGithub, FiExternalLink, FiCode } from 'react-icons/fi';

const projects = [
  {
    title: 'Online Clothes Shopping Website',
    description: 'A fully responsive e-commerce platform with product listings, category filtering, add-to-cart functionality, and smooth interactive UI. Designed for an engaging shopping experience across all devices.',
    tech: ['Java', 'Spring Boot', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    emoji: '🛍️',
    color: 'from-cyan-500/10 to-blue-500/10',
    border: 'border-cyan-400/20',
    badge: 'bg-cyan-400/10 text-cyan-300 border-cyan-400/20',
    github: 'https://github.com/Nagarajan-M11i/',
    live: null,
  },
  {
    title: 'Student Management System',
    description: 'Console-based CRUD application for managing student records with full database connectivity. Supports adding, updating, searching, and deleting student data with persistent MySQL storage.',
    tech: ['Java', 'MySQL', 'JDBC'],
    emoji: '🎓',
    color: 'from-indigo-500/10 to-violet-500/10',
    border: 'border-indigo-400/20',
    badge: 'bg-indigo-400/10 text-indigo-300 border-indigo-400/20',
    github: 'https://github.com/Nagarajan-M11i/',
    live: null,
  },
  {
    title: 'Portfolio Website',
    description: 'This very site — a modern developer portfolio with a stunning dark UI, AOS animations, a fully functional Job Tracker dashboard with localStorage persistence, and smooth scroll navigation.',
    tech: ['React', 'Tailwind CSS', 'Vite', 'EmailJS'],
    emoji: '💼',
    color: 'from-violet-500/10 to-pink-500/10',
    border: 'border-violet-400/20',
    badge: 'bg-violet-400/10 text-violet-300 border-violet-400/20',
    github: 'https://github.com/Nagarajan-M11i/',
    live: '#hero',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="absolute top-0 left-0 right-0 section-divider" />
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16" data-aos="fade-up">
          <span className="text-cyan-400 font-body text-sm tracking-widest uppercase">What I've Built</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mt-2">
            Featured <span className="text-gradient">Projects</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <div key={project.title} data-aos="fade-up" data-aos-delay={i * 120} className="group">
              <div className={`glass-card rounded-2xl overflow-hidden border ${project.border} hover:border-opacity-60 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/30 h-full flex flex-col`}>
                <div className={`bg-gradient-to-br ${project.color} p-6 border-b ${project.border}`}>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-4xl">{project.emoji}</span>
                    <div className="flex items-center gap-2">
                      <FiCode className="text-slate-400" size={16} />
                      <span className="text-slate-500 text-xs font-body">Project</span>
                    </div>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white leading-tight">{project.title}</h3>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <p className="text-slate-400 font-body text-sm leading-relaxed mb-5 flex-1">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map(t => (
                      <span key={t} className={`px-2.5 py-1 rounded-lg text-xs font-body font-medium border ${project.badge}`}>{t}</span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <a href={project.github} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-lg glass border border-slate-700/50 text-slate-300 hover:text-white hover:border-slate-500/50 text-sm font-body transition-all duration-200 flex-1 justify-center">
                      <FiGithub size={14} /> GitHub
                    </a>
                    {/* {project.live && (
                      <a href={project.live}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg btn-primary text-white text-sm font-body flex-1 justify-center">
                        <FiExternalLink size={14} /> Live Demo
                      </a>
                    )} */}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
