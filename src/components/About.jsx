import { GraduationCap, MapPin } from 'lucide-react';
import { ABOUT_DATA, PERSONAL_INFO } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import IconMapper from './IconMapper';
import SectionHeading from './SectionHeading';

export default function About() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Building Strong Engineering Foundations"
          subtitle="Combining algorithmic problem-solving with practical software design and data science exploration."
        />

        <div
          ref={ref}
          className={`reveal ${isVisible ? 'is-visible' : ''} grid grid-cols-1 lg:grid-cols-12 gap-8 items-start`}
        >
          {/* Narrative + Quick Stats */}
          <div className="lg:col-span-7 space-y-6">
            <div className="glass-card p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-indigo-300">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-500/10 px-2.5 py-1 border border-indigo-400/20">
                  <GraduationCap className="h-3.5 w-3.5" />
                  {PERSONAL_INFO.university}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.04] px-2.5 py-1 border border-white/10 text-slate-300">
                  <MapPin className="h-3.5 w-3.5 text-sky-400" />
                  {PERSONAL_INFO.location}
                </span>
              </div>

              {ABOUT_DATA.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-slate-300 text-base leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Highlight Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {ABOUT_DATA.highlights.map((item) => (
                <div
                  key={item.label}
                  className="glass-card-hover p-5 text-left"
                >
                  <div className="text-2xl font-extrabold gradient-text">
                    {item.value}
                  </div>
                  <div className="mt-1 text-xs font-medium text-slate-400">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Core Interests */}
          <div className="lg:col-span-5 glass-card p-6 sm:p-7">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-5">
              Core Areas of Interest
            </h3>
            <div className="space-y-3.5">
              {ABOUT_DATA.interests.map((interest) => (
                <div
                  key={interest.label}
                  className="group flex items-start gap-3.5 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5 transition-all duration-300 hover:border-indigo-400/30 hover:bg-indigo-500/[0.07]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 text-indigo-300 border border-indigo-400/20 transition-transform duration-300 group-hover:scale-105">
                    <IconMapper name={interest.icon} className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">
                      {interest.label}
                    </h4>
                    <p className="mt-0.5 text-xs text-slate-400 leading-relaxed">
                      {interest.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
