import { useState, useRef } from 'react';
import { FiMail, FiGithub, FiLinkedin, FiSend, FiPhone, FiMapPin } from 'react-icons/fi';
import emailjs from '@emailjs/browser';


const SERVICE_ID  = 'service_aza35ys';
const TEMPLATE_ID = 'template_f0ixfpz';
const PUBLIC_KEY  = 'tzAc0qSvSvE-jfOh-';

export default function Contact() {
  const formRef = useRef(null);
  const [form, setForm]     = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');   // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg('');

    // We pass templateParams directly so variable names are guaranteed correct
    const templateParams = {
      from_name : form.name,
      reply_to  : form.email,
      message   : form.message,
      to_email  : 'nagarajami004@gmail.com',   // some templates need this
    };

    try {
      const result = await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        templateParams,
        PUBLIC_KEY
      );
      console.log('EmailJS SUCCESS:', result.status, result.text);
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 7000);
    } catch (err) {
      // Log the real error so you can see it in browser DevTools (F12 → Console)
      console.error('EmailJS FAILED:', err);
      const detail = err?.text || err?.message || JSON.stringify(err);
      setErrorMsg(`Send failed (${detail}). Check browser console (F12) for details.`);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 8000);
    }
  };

  const isLoading = status === 'sending';

  return (
    <section id="contact" className="py-24 relative">
      <div className="absolute top-0 left-0 right-0 section-divider" />
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16" data-aos="fade-up">
          <span className="text-cyan-400 font-body text-sm tracking-widest uppercase">Get In Touch</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mt-2">
            Contact <span className="text-gradient">Me</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">

          {/* ── Left – Info ── */}
          <div data-aos="fade-right">
            <div className="glass-card rounded-2xl p-8 h-full">
              <h3 className="font-display text-xl font-bold text-white mb-4">Let's work together</h3>
              <p className="text-slate-400 font-body leading-relaxed mb-8">
                I'm actively looking for entry-level opportunities as a Java Full Stack Developer.
                Feel free to reach out for collaborations, internships, or just a friendly chat about tech!
              </p>

              <div className="flex flex-col gap-4 mb-8">
                <a href="mailto:nagarajami004@gmail.com"
                  className="flex items-center gap-4 p-4 rounded-xl glass border border-cyan-400/10 hover:border-cyan-400/30 transition-all duration-200 group">
                  <div className="w-10 h-10 rounded-lg bg-cyan-400/10 flex items-center justify-center group-hover:bg-cyan-400/20 transition-colors">
                    <FiMail className="text-cyan-400" size={18} />
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs font-body">Email</p>
                    <p className="text-white text-sm font-body font-medium">nagarajami004@gmail.com</p>
                  </div>
                </a>

                <a href="tel:+916382556249"
                  className="flex items-center gap-4 p-4 rounded-xl glass border border-indigo-400/10 hover:border-indigo-400/30 transition-all duration-200 group">
                  <div className="w-10 h-10 rounded-lg bg-indigo-400/10 flex items-center justify-center group-hover:bg-indigo-400/20 transition-colors">
                    <FiPhone className="text-indigo-400" size={18} />
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs font-body">Phone</p>
                    <p className="text-white text-sm font-body font-medium">+91 6382556249</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 rounded-xl glass border border-violet-400/10">
                  <div className="w-10 h-10 rounded-lg bg-violet-400/10 flex items-center justify-center">
                    <FiMapPin className="text-violet-400" size={18} />
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs font-body">Location</p>
                    <p className="text-white text-sm font-body font-medium">Tenkasi, Tamil Nadu, India</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <a href="https://github.com/Nagarajan-M11i/" target="_blank" rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl glass border border-slate-700/50 text-slate-400 hover:text-white hover:border-slate-500/50 font-body text-sm transition-all duration-200">
                  <FiGithub size={16} /> GitHub
                </a>
                <a href="https://www.linkedin.com/in/nagarajan004" target="_blank" rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl glass border border-indigo-400/20 text-indigo-400 hover:bg-indigo-400/10 font-body text-sm transition-all duration-200">
                  <FiLinkedin size={16} /> LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* ── Right – Form ── */}
          <div data-aos="fade-left">
            <div className="glass-card rounded-2xl p-8">
              <h3 className="font-display text-xl font-bold text-white mb-6">Send a Message</h3>

              {status === 'success' && (
                <div className="mb-5 p-4 rounded-xl bg-green-400/10 border border-green-400/20 text-green-400 text-sm font-body text-center">
                  ✅ Message sent successfully! I'll reply to your email soon.
                </div>
              )}

              {status === 'error' && (
                <div className="mb-5 p-4 rounded-xl bg-red-400/10 border border-red-400/20 text-red-400 text-sm font-body">
                  <p className="font-medium mb-1">❌ Could not send message</p>
                  <p className="text-xs opacity-80 mb-2">{errorMsg}</p>
                  <p className="text-xs opacity-60">
                    👉 Open browser DevTools (F12 → Console) to see the exact error,
                    then fix your EmailJS template variables to match:{' '}
                    <code className="bg-red-900/30 px-1 rounded">from_name</code>,{' '}
                    <code className="bg-red-900/30 px-1 rounded">reply_to</code>,{' '}
                    <code className="bg-red-900/30 px-1 rounded">message</code>
                  </p>
                </div>
              )}

              <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="text-slate-400 text-xs font-body mb-1.5 block">Your Name</label>
                  <input
                    type="text" placeholder="Enter Your Name" value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    required disabled={isLoading}
                    className="w-full px-4 py-3 bg-navy-800/50 border border-slate-700/50 rounded-xl text-white font-body placeholder-slate-600 focus:outline-none focus:border-cyan-400/50 transition-colors text-sm disabled:opacity-50"
                  />
                </div>
                <div>
                  <label className="text-slate-400 text-xs font-body mb-1.5 block">Email Address</label>
                  <input
                    type="email" placeholder="@example.com" value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    required disabled={isLoading}
                    className="w-full px-4 py-3 bg-navy-800/50 border border-slate-700/50 rounded-xl text-white font-body placeholder-slate-600 focus:outline-none focus:border-cyan-400/50 transition-colors text-sm disabled:opacity-50"
                  />
                </div>
                <div>
                  <label className="text-slate-400 text-xs font-body mb-1.5 block">Message</label>
                  <textarea
                    placeholder="Tell me about the opportunity or project..." rows={5}
                    value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                    required disabled={isLoading}
                    className="w-full px-4 py-3 bg-navy-800/50 border border-slate-700/50 rounded-xl text-white font-body placeholder-slate-600 focus:outline-none focus:border-cyan-400/50 transition-colors text-sm resize-none disabled:opacity-50"
                  />
                </div>
                <button
                  type="submit" disabled={isLoading}
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl btn-primary text-white font-body font-medium disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                      </svg>
                      Sending…
                    </>
                  ) : (
                    <><FiSend size={16} /> Send Message</>
                  )}
                </button>
                <p className="text-slate-600 text-xs font-body text-center">
                  Messages are delivered directly to my inbox via EmailJS
                </p>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
