import { Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeading from './SectionHeading';

export default function Education() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic Background"
          subtitle="Structured academic progression in Computer Science and foundational sciences."
        />

        <div
          ref={ref}
          className={`reveal ${isVisible ? 'is-visible' : ''} relative space-y-6 before:absolute before:left-5 sm:before:left-6 before:top-3 before:bottom-3 before:w-px before:bg-gradient-to-b before:from-indigo-500/70 before:via-violet-500/40 before:to-transparent`}
        >
          {EDUCATION.map((item) => (
            <div key={item.id} className="relative pl-14 sm:pl-16">
              {/* Timeline Node */}
              <div
                className={`absolute left-1.5 sm:left-2.5 top-6 flex h-7 w-7 items-center justify-center rounded-full border ${
                  item.current
                    ? 'border-indigo-400 bg-indigo-500/25 text-indigo-200 shadow-[0_0_20px_rgba(99,102,241,0.5)]'
                    : 'border-white/20 bg-navy-900 text-slate-300'
                }`}
              >
                <GraduationCap className="h-3.5 w-3.5" />
              </div>

              <div className="glass-card-hover p-6 sm:p-7">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      {item.degree}
                    </h3>
                    <p className="text-sm font-medium text-indigo-300 mt-0.5">
                      {item.institution}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-300">
                      <Calendar className="h-3.5 w-3.5 text-indigo-400" />
                      {item.period}
                    </span>
                    <span className="rounded-lg border border-indigo-400/25 bg-indigo-500/15 px-3 py-1 text-xs font-mono font-semibold text-indigo-200">
                      {item.score}
                    </span>
                  </div>
                </div>

                <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                  {item.details}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
