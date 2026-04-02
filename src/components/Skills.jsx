import {
  FaJava, FaHtml5, FaCss3Alt, FaJs, FaReact, FaBootstrap, FaGitAlt, FaDatabase,
} from 'react-icons/fa';
import { SiSpringboot, SiMysql, SiIntellijidea, SiEclipseide } from 'react-icons/si';
import { VscCode } from 'react-icons/vsc';

const skillGroups = [
  {
    title: 'Backend',
    color: 'text-orange-400',
    borderColor: 'border-orange-400/20',
    bgColor: 'bg-orange-400/5',
    skills: [
      { name: 'Java', icon: <FaJava size={32} className="text-orange-400" /> },
      { name: 'Spring Boot', icon: <SiSpringboot size={28} className="text-green-400" /> },
      { name: 'JDBC', icon: <FaDatabase size={28} className="text-blue-400" /> },
      { name: 'MySQL', icon: <SiMysql size={32} className="text-blue-500" /> },
    ]
  },
  {
    title: 'Frontend',
    color: 'text-cyan-400',
    borderColor: 'border-cyan-400/20',
    bgColor: 'bg-cyan-400/5',
    skills: [
      { name: 'HTML5', icon: <FaHtml5 size={30} className="text-orange-500" /> },
      { name: 'CSS3', icon: <FaCss3Alt size={30} className="text-blue-400" /> },
      { name: 'JavaScript', icon: <FaJs size={28} className="text-yellow-400" /> },
      { name: 'React', icon: <FaReact size={30} className="text-cyan-400" /> },
      { name: 'Bootstrap', icon: <FaBootstrap size={30} className="text-purple-400" /> },
    ]
  },
  {
    title: 'Tools & IDEs',
    color: 'text-violet-400',
    borderColor: 'border-violet-400/20',
    bgColor: 'bg-violet-400/5',
    skills: [
      { name: 'VS Code', icon: <VscCode size={30} className="text-blue-400" /> },
      { name: 'IntelliJ IDEA', icon: <SiIntellijidea size={28} className="text-pink-400" /> },
      { name: 'Eclipse', icon: <SiEclipseide size={28} className="text-indigo-400" /> },
      { name: 'Git', icon: <FaGitAlt size={28} className="text-orange-400" /> },
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="absolute top-0 left-0 right-0 section-divider" />
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16" data-aos="fade-up">
          <span className="text-cyan-400 font-body text-sm tracking-widest uppercase">What I Work With</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mt-2">
            Tech <span className="text-gradient">Stack</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillGroups.map((group, gi) => (
            <div key={group.title} data-aos="fade-up" data-aos-delay={gi * 100}>
              <div className={`glass-card rounded-2xl p-6 h-full hover:border-opacity-40 transition-all duration-300 hover:-translate-y-1`}
                style={{ borderColor: `rgba(var(--${group.color}), 0.2)` }}>
                <h3 className={`font-display text-lg font-bold ${group.color} mb-6 flex items-center gap-2`}>
                  <span className={`w-2 h-2 rounded-full ${group.bgColor.replace('bg', 'bg')} border ${group.borderColor}`} style={{ backgroundColor: 'currentColor' }} />
                  {group.title}
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {group.skills.map(skill => (
                    <div key={skill.name}
                      className={`flex flex-col items-center gap-2 p-4 rounded-xl ${group.bgColor} border ${group.borderColor} hover:scale-105 transition-all duration-200 cursor-default group`}>
                      <div className="group-hover:scale-110 transition-transform duration-200">
                        {skill.icon}
                      </div>
                      <span className="text-slate-300 text-xs font-body font-medium text-center">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Soft Skills */}
        <div className="mt-12" data-aos="fade-up">
          <div className="glass-card rounded-2xl p-8">
            <h3 className="font-display text-lg font-bold text-white mb-6 text-center">Soft Skills</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {['Problem Solving', 'Teamwork', 'Quick Learner', 'Communication', 'Time Management'].map(skill => (
                <span key={skill}
                  className="px-4 py-2 rounded-full glass border border-indigo-400/20 text-indigo-300 text-sm font-body hover:bg-indigo-400/10 transition-all duration-200">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
