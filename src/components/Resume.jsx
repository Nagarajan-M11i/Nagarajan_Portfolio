import { FiDownload, FiEye, FiFileText } from 'react-icons/fi';

export default function Resume() {
  return (
    <section id="resume" className="py-24 relative">
      <div className="absolute top-0 left-0 right-0 section-divider" />
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16" data-aos="fade-up">
          <span className="text-cyan-400 font-body text-sm tracking-widest uppercase">My Credentials</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mt-2">
            My <span className="text-gradient">Resume</span>
          </h2>
        </div>

        <div className="max-w-2xl mx-auto" data-aos="fade-up">
          <div className="glass-card rounded-3xl p-10 border border-indigo-400/20 text-center">
            {/* PDF Icon Preview */}
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 border border-indigo-400/20 flex items-center justify-center mx-auto mb-6">
              <FiFileText className="text-indigo-400" size={40} />
            </div>

            <h3 className="font-display text-2xl font-bold text-white mb-2">Nagarajan M</h3>
            <p className="text-slate-400 font-body mb-2">Java Full Stack Developer</p>
            <p className="text-slate-500 font-body text-sm mb-8">Nagarajan_M_Resume.pdf</p>

            <div className="flex gap-4 justify-center flex-wrap">
              <a
                href="/Nagarajan_M_Resume.pdf"
                download="Nagarajan_M_Resume.pdf"
                className="flex items-center gap-2 px-8 py-3.5 rounded-xl btn-primary text-white font-body font-medium text-lg"
              >
                <FiDownload size={20} /> Download Resume
              </a>
              <a
                href="/Nagarajan_M_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-8 py-3.5 rounded-xl glass border border-cyan-400/20 text-cyan-400 font-body font-medium hover:bg-cyan-400/10 transition-all duration-300 text-lg"
              >
                <FiEye size={20} /> Preview
              </a>
            </div>

            <div className="mt-8 pt-8 border-t border-slate-700/30 grid grid-cols-3 gap-4">
              {[
                { label: 'Education', value: 'B.E. CSE' },
                { label: 'CGPA', value: '8.0 / 10' },
                { label: 'Status', value: 'Fresher' },
              ].map(item => (
                <div key={item.label}>
                  <p className="text-slate-500 text-xs font-body mb-1">{item.label}</p>
                  <p className="text-white font-display font-bold text-sm">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
