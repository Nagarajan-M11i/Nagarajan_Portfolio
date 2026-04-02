import { FiBookOpen, FiAward, FiCode } from 'react-icons/fi';

const certifications = [
  { title: 'Data Structures & Algorithms', issuer: 'Finest Coder', icon: '🧠', color: 'text-cyan-400', border: 'border-cyan-400/20' },
  { title: 'Web Development Internship', issuer: 'Anjana Infotech', icon: '🌐', color: 'text-indigo-400', border: 'border-indigo-400/20' },
  { title: 'Full Stack Development', issuer: "Let's Gametech", icon: '🚀', color: 'text-violet-400', border: 'border-violet-400/20' },
];

const internships = [
  { title: 'Data Structures & Algorithms', company: 'Finest Coder', duration: '15 Days', desc: 'Learned core data structures and solved algorithmic problems in Java.' },
  { title: 'Web Development', company: 'Veltech', duration: '15 Days', desc: 'Designed responsive web pages using HTML, CSS, and JavaScript.' },
];

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="absolute top-0 left-0 right-0 section-divider" />
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <span className="text-cyan-400 font-body text-sm tracking-widest uppercase">Who I Am</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mt-2">
            About <span className="text-gradient">Me</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left - Bio */}
          <div data-aos="fade-right">
            <div className="glass-card rounded-2xl p-8 hover:border-cyan-400/25 transition-all duration-300">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-cyan-400/10 flex items-center justify-center">
                  <FiCode className="text-cyan-400" size={20} />
                </div>
                <h3 className="font-display text-xl font-bold text-white">My Story</h3>
              </div>
              <p className="text-slate-400 font-body leading-relaxed mb-4">
                I'm <span className="text-cyan-400 font-medium">Nagarajan M</span>, a passionate fresher Java Full Stack Developer 
                currently pursuing my Bachelor of Engineering in Computer Science at PSR Engineering College, Sivakasi.
              </p>
              <p className="text-slate-400 font-body leading-relaxed mb-4">
                With a strong foundation in <span className="text-white font-medium">Java, Spring Boot, MySQL</span>, and modern web technologies, 
                I love crafting scalable applications that solve real problems. My CGPA of <span className="text-green-400 font-medium">8/10</span> reflects my 
                dedication to learning.
              </p>
              <p className="text-slate-400 font-body leading-relaxed">
                I'm actively seeking an entry-level role where I can apply my problem-solving skills and grow as a developer.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4">
                {[
                  { label: 'Location', value: 'Tenkasi, TN' },
                  { label: 'Email', value: 'nagarajami004@gmail.com', small: true },
                  { label: 'Phone', value: '6382556249' },
                  { label: 'Status', value: 'Open to Work', green: true },
                ].map(item => (
                  <div key={item.label} className="bg-navy-800/50 rounded-xl p-3 border border-slate-700/30">
                    <p className="text-slate-500 text-xs font-body mb-1">{item.label}</p>
                    <p className={`font-body font-medium ${item.small ? 'text-xs' : 'text-sm'} ${item.green ? 'text-green-400' : 'text-white'}`}>
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right - Education + Certs */}
          <div className="flex flex-col gap-6" data-aos="fade-left">
            {/* Education */}
            <div className="glass-card rounded-2xl p-8 hover:border-indigo-400/25 transition-all duration-300">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-indigo-400/10 flex items-center justify-center">
                  <FiBookOpen className="text-indigo-400" size={20} />
                </div>
                <h3 className="font-display text-xl font-bold text-white">Education</h3>
              </div>
              <div className="relative pl-6">
                <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500 to-transparent" />
                
                <div className="relative mb-6">
                  <div className="absolute -left-8 top-1 w-4 h-4 rounded-full bg-indigo-500 border-2 border-navy-950" />
                  <div className="bg-navy-800/50 rounded-xl p-4 border border-indigo-400/10">
                    <div className="flex justify-between items-start flex-wrap gap-1 mb-1">
                      <h4 className="font-body font-semibold text-white">B.E. Computer Science</h4>
                      <span className="text-xs text-indigo-400 bg-indigo-400/10 px-2 py-0.5 rounded-full">2022 – 2026</span>
                    </div>
                    <p className="text-slate-400 text-sm font-body">PSR Engineering College, Sivakasi</p>
                    <p className="text-green-400 text-sm font-medium mt-1">CGPA: 8.0 / 10</p>
                  </div>
                </div>

                <div className="relative">
                  <div className="absolute -left-8 top-1 w-4 h-4 rounded-full bg-violet-500 border-2 border-navy-950" />
                  <div className="bg-navy-800/50 rounded-xl p-4 border border-violet-400/10">
                    <div className="flex justify-between items-start flex-wrap gap-1 mb-1">
                      <h4 className="font-body font-semibold text-white">HSC – 12th Grade</h4>
                      <span className="text-xs text-violet-400 bg-violet-400/10 px-2 py-0.5 rounded-full">May 2022</span>
                    </div>
                    <p className="text-slate-400 text-sm font-body">Success Matric Hr. Sec. School, Kadayanallur</p>
                    <p className="text-green-400 text-sm font-medium mt-1">Percentage: 76%</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div className="glass-card rounded-2xl p-8 hover:border-violet-400/25 transition-all duration-300">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-violet-400/10 flex items-center justify-center">
                  <FiAward className="text-violet-400" size={20} />
                </div>
                <h3 className="font-display text-xl font-bold text-white">Certifications</h3>
              </div>
              <div className="flex flex-col gap-3">
                {certifications.map(cert => (
                  <div key={cert.title} className={`flex items-center gap-4 p-3 bg-navy-800/50 rounded-xl border ${cert.border}`}>
                    <span className="text-2xl">{cert.icon}</span>
                    <div>
                      <p className={`font-body font-medium text-sm ${cert.color}`}>{cert.title}</p>
                      <p className="text-slate-500 text-xs font-body">{cert.issuer}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
