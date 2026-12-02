import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  PERSONAL_INFO,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        id="printable-resume"
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-navy-950 p-6 sm:p-8 text-slate-100 shadow-2xl"
      >
        {/* Top Action Bar */}
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div>
            <h2 id="resume-modal-title" className="text-base font-bold text-white">
              Resume Preview
            </h2>
            <p className="text-xs text-slate-400">
              Save as PDF via Print, or configure <code className="text-indigo-300">resumeUrl</code> in{' '}
              <code className="text-slate-300">src/data/portfolioData.js</code>.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-primary py-2 px-4 text-xs"
            >
              <Printer className="h-4 w-4" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="rounded-xl border border-white/10 bg-white/[0.05] p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Resume Content */}
        <div className="space-y-6 text-sm">
          <div className="border-b border-white/10 pb-4">
            <h3 className="text-2xl font-extrabold text-white">
              {PERSONAL_INFO.name}
            </h3>
            <p className="text-indigo-300 font-medium mt-1">
              {PERSONAL_INFO.role}
            </p>
            <p className="text-xs text-slate-400 mt-2">
              {PERSONAL_INFO.email} · {PERSONAL_INFO.location}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-300 mb-2">
              Education
            </h4>
            <div className="space-y-2">
              {EDUCATION.map((edu) => (
                <div key={edu.id} className="flex flex-wrap justify-between gap-2">
                  <div>
                    <span className="font-semibold text-white">{edu.degree}</span>
                    <span className="text-slate-400"> — {edu.institution}</span>
                  </div>
                  <span className="text-xs font-mono text-slate-300">
                    {edu.period} · {edu.score}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-300 mb-2">
              Technical Skills
            </h4>
            <div className="space-y-1.5 text-slate-300">
              {SKILL_CATEGORIES.map((cat) => (
                <p key={cat.id}>
                  <span className="font-semibold text-white">{cat.title}: </span>
                  {cat.skills.map((s) => s.name).join(', ')}
                </p>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-300 mb-2">
              Projects
            </h4>
            <div className="space-y-3">
              {PROJECTS.map((proj) => (
                <div key={proj.id}>
                  <div className="flex flex-wrap justify-between gap-2">
                    <span className="font-semibold text-white">{proj.title}</span>
                    <span className="text-xs font-mono text-indigo-300">
                      {proj.technologies.join(' · ')}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{proj.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-300 mb-2">
                Achievements
              </h4>
              <ul className="list-disc list-inside space-y-1 text-xs text-slate-300">
                {ACHIEVEMENTS.map((a) => (
                  <li key={a.id}>{a.title}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-300 mb-2">
                Certifications
              </h4>
              <ul className="list-disc list-inside space-y-1 text-xs text-slate-300">
                {CERTIFICATIONS.map((c) => (
                  <li key={c.id}>{c.title}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
