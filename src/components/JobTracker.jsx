import { useState, useEffect } from 'react';
import { FiPlus, FiSearch, FiTrash2, FiBriefcase, FiFilter, FiX } from 'react-icons/fi';

const STATUS_CONFIG = {
  Applied: { color: 'text-blue-400', bg: 'bg-blue-400/10', border: 'border-blue-400/30', dot: 'bg-blue-400' },
  Interview: { color: 'text-yellow-400', bg: 'bg-yellow-400/10', border: 'border-yellow-400/30', dot: 'bg-yellow-400' },
  Rejected: { color: 'text-red-400', bg: 'bg-red-400/10', border: 'border-red-400/30', dot: 'bg-red-400' },
  Selected: { color: 'text-green-400', bg: 'bg-green-400/10', border: 'border-green-400/30', dot: 'bg-green-400' },
};

const STAGES = ['Resume Screening', 'Technical Round', 'HR Round', 'Final Round', 'Offer Received', 'N/A'];

const defaultForm = { company: '', role: '', status: 'Applied', date: '', stage: 'N/A', notes: '' };

export default function JobTracker() {
  const [jobs, setJobs] = useState(() => {
    try { return JSON.parse(localStorage.getItem('nagaraj_jobs') || '[]'); } catch { return []; }
  });
  const [form, setForm] = useState(defaultForm);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem('nagaraj_jobs', JSON.stringify(jobs));
  }, [jobs]);

  const stats = Object.keys(STATUS_CONFIG).reduce((acc, s) => ({
    ...acc, [s]: jobs.filter(j => j.status === s).length
  }), {});

  const filtered = jobs.filter(j => {
    const matchStatus = filter === 'All' || j.status === filter;
    const matchSearch = j.company.toLowerCase().includes(search.toLowerCase()) || j.role.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.company || !form.role) return;
    if (editId) {
      setJobs(jobs.map(j => j.id === editId ? { ...form, id: editId } : j));
      setEditId(null);
    } else {
      setJobs([{ ...form, id: Date.now() }, ...jobs]);
    }
    setForm(defaultForm);
    setShowForm(false);
  };

  const handleDelete = (id) => setJobs(jobs.filter(j => j.id !== id));

  const handleEdit = (job) => {
    setForm({ company: job.company, role: job.role, status: job.status, date: job.date, stage: job.stage, notes: job.notes || '' });
    setEditId(job.id);
    setShowForm(true);
  };

  const total = jobs.length;

  return (
    <section id="jobtracker" className="py-24 relative">
      <div className="absolute top-0 left-0 right-0 section-divider" />
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <span className="text-cyan-400 font-body text-sm tracking-widest uppercase">Track Your Journey</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mt-2">
            Job Application <span className="text-gradient">Tracker</span>
          </h2>
          <p className="text-slate-400 font-body mt-3 max-w-lg mx-auto">
            Keep track of every application, interview stage, and opportunity — all stored locally in your browser.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8" data-aos="fade-up">
          {Object.entries(STATUS_CONFIG).map(([status, cfg]) => (
            <div key={status} className={`glass-card rounded-2xl p-5 border ${cfg.border} hover:-translate-y-1 transition-all duration-200`}>
              <div className="flex items-center justify-between mb-2">
                <span className={`text-xs font-body font-medium ${cfg.color} uppercase tracking-wider`}>{status}</span>
                <span className={`w-2 h-2 rounded-full ${cfg.dot}`} />
              </div>
              <p className={`font-display text-3xl font-bold ${cfg.color}`}>{stats[status] || 0}</p>
              {total > 0 && (
                <div className="mt-2 h-1 bg-navy-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${cfg.dot} rounded-full transition-all duration-500`}
                    style={{ width: `${((stats[status] || 0) / total) * 100}%` }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Controls */}
        <div className="glass-card rounded-2xl p-6 mb-6" data-aos="fade-up">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-xs">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
              <input
                type="text"
                placeholder="Search company or role..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-navy-800/50 border border-slate-700/50 rounded-xl text-white text-sm font-body placeholder-slate-500 focus:outline-none focus:border-cyan-400/50 transition-colors"
              />
            </div>

            {/* Filters */}
            <div className="flex gap-2 flex-wrap">
              {['All', ...Object.keys(STATUS_CONFIG)].map(s => (
                <button
                  key={s}
                  onClick={() => setFilter(s)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-body font-medium transition-all duration-200 ${
                    filter === s
                      ? 'btn-primary text-white'
                      : 'glass border border-slate-700/50 text-slate-400 hover:text-white'
                  }`}
                >
                  {s} {s !== 'All' && `(${stats[s] || 0})`}
                </button>
              ))}
            </div>

            {/* Add Button */}
            <button
              onClick={() => { setShowForm(!showForm); setEditId(null); setForm(defaultForm); }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl btn-primary text-white text-sm font-body font-medium whitespace-nowrap"
            >
              {showForm ? <FiX size={16} /> : <FiPlus size={16} />}
              {showForm ? 'Cancel' : 'Add Job'}
            </button>
          </div>
        </div>

        {/* Add/Edit Form */}
        {showForm && (
          <div className="glass-card rounded-2xl p-6 mb-6 border border-indigo-400/20" data-aos="fade-down">
            <h3 className="font-display text-lg font-bold text-white mb-5">
              {editId ? '✏️ Edit Application' : '➕ New Job Application'}
            </h3>
            <form onSubmit={handleSubmit} className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="text-slate-400 text-xs font-body mb-1 block">Company Name *</label>
                <input
                  type="text"
                  placeholder="e.g. TCS, Infosys"
                  value={form.company}
                  onChange={e => setForm({...form, company: e.target.value})}
                  required
                  className="w-full px-4 py-2.5 bg-navy-800/50 border border-slate-700/50 rounded-xl text-white text-sm font-body placeholder-slate-600 focus:outline-none focus:border-indigo-400/50 transition-colors"
                />
              </div>
              <div>
                <label className="text-slate-400 text-xs font-body mb-1 block">Role Applied *</label>
                <input
                  type="text"
                  placeholder="e.g. Java Developer"
                  value={form.role}
                  onChange={e => setForm({...form, role: e.target.value})}
                  required
                  className="w-full px-4 py-2.5 bg-navy-800/50 border border-slate-700/50 rounded-xl text-white text-sm font-body placeholder-slate-600 focus:outline-none focus:border-indigo-400/50 transition-colors"
                />
              </div>
              <div>
                <label className="text-slate-400 text-xs font-body mb-1 block">Date Applied</label>
                <input
                  type="date"
                  value={form.date}
                  onChange={e => setForm({...form, date: e.target.value})}
                  className="w-full px-4 py-2.5 bg-navy-800/50 border border-slate-700/50 rounded-xl text-white text-sm font-body focus:outline-none focus:border-indigo-400/50 transition-colors"
                />
              </div>
              <div>
                <label className="text-slate-400 text-xs font-body mb-1 block">Status</label>
                <select
                  value={form.status}
                  onChange={e => setForm({...form, status: e.target.value})}
                  className="w-full px-4 py-2.5 bg-navy-800/80 border border-slate-700/50 rounded-xl text-white text-sm font-body focus:outline-none focus:border-indigo-400/50 transition-colors"
                >
                  {Object.keys(STATUS_CONFIG).map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="text-slate-400 text-xs font-body mb-1 block">Interview Stage</label>
                <select
                  value={form.stage}
                  onChange={e => setForm({...form, stage: e.target.value})}
                  className="w-full px-4 py-2.5 bg-navy-800/80 border border-slate-700/50 rounded-xl text-white text-sm font-body focus:outline-none focus:border-indigo-400/50 transition-colors"
                >
                  {STAGES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="text-slate-400 text-xs font-body mb-1 block">Notes (optional)</label>
                <input
                  type="text"
                  placeholder="Any notes..."
                  value={form.notes}
                  onChange={e => setForm({...form, notes: e.target.value})}
                  className="w-full px-4 py-2.5 bg-navy-800/50 border border-slate-700/50 rounded-xl text-white text-sm font-body placeholder-slate-600 focus:outline-none focus:border-indigo-400/50 transition-colors"
                />
              </div>
              <div className="md:col-span-3 flex gap-3">
                <button type="submit" className="px-6 py-2.5 rounded-xl btn-primary text-white text-sm font-body font-medium">
                  {editId ? 'Update Application' : 'Add Application'}
                </button>
                <button type="button" onClick={() => { setShowForm(false); setEditId(null); setForm(defaultForm); }}
                  className="px-6 py-2.5 rounded-xl glass border border-slate-700/50 text-slate-400 hover:text-white text-sm font-body transition-all duration-200">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Job Cards */}
        {filtered.length === 0 ? (
          <div className="glass-card rounded-2xl p-16 text-center" data-aos="fade-up">
            <FiBriefcase className="text-slate-600 mx-auto mb-4" size={48} />
            <p className="text-slate-500 font-body text-lg">
              {jobs.length === 0 ? "No applications yet. Start tracking your job search!" : "No results match your filters."}
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((job, i) => {
              const cfg = STATUS_CONFIG[job.status];
              return (
                <div key={job.id} data-aos="fade-up" data-aos-delay={i * 50}
                  className={`glass-card rounded-2xl p-5 border ${cfg.border} hover:-translate-y-1 transition-all duration-200 group`}>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 min-w-0">
                      <h4 className="font-display font-bold text-white text-base truncate">{job.company}</h4>
                      <p className="text-slate-400 text-sm font-body truncate">{job.role}</p>
                    </div>
                    <div className="flex gap-2 ml-3">
                      <button onClick={() => handleEdit(job)}
                        className="opacity-0 group-hover:opacity-100 w-7 h-7 rounded-lg glass border border-slate-700/50 flex items-center justify-center text-slate-400 hover:text-white transition-all duration-200 text-xs">
                        ✏️
                      </button>
                      <button onClick={() => handleDelete(job.id)}
                        className="opacity-0 group-hover:opacity-100 w-7 h-7 rounded-lg glass border border-red-400/20 flex items-center justify-center text-red-400 hover:bg-red-400/10 transition-all duration-200">
                        <FiTrash2 size={12} />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-body font-medium ${cfg.bg} ${cfg.color} border ${cfg.border}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                      {job.status}
                    </span>
                    {job.stage !== 'N/A' && (
                      <span className="px-2.5 py-1 rounded-lg text-xs font-body glass border border-slate-700/30 text-slate-400">
                        {job.stage}
                      </span>
                    )}
                  </div>

                  {job.notes && <p className="text-slate-500 text-xs font-body italic mb-2 line-clamp-1">{job.notes}</p>}

                  {job.date && (
                    <p className="text-slate-600 text-xs font-body">
                      📅 {new Date(job.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}

        <p className="text-center text-slate-600 text-xs font-body mt-6">
          💾 Data is saved locally in your browser via localStorage
        </p>
      </div>
    </section>
  );
}
