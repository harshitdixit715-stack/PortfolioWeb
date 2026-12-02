import { ACHIEVEMENTS } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import IconMapper from './IconMapper';
import SectionHeading from './SectionHeading';

export default function Achievements() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="achievements" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Achievements"
          title="Milestones & Recognition"
          subtitle="Consistent coding practice, hackathons, and technical community involvement."
        />

        <div
          ref={ref}
          className={`reveal ${isVisible ? 'is-visible' : ''} grid grid-cols-1 sm:grid-cols-2 gap-6`}
        >
          {ACHIEVEMENTS.map((item) => (
            <div
              key={item.id}
              className="glass-card-hover group p-6 sm:p-7 flex items-start gap-4"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-indigo-400/25 bg-gradient-to-br from-indigo-500/20 via-violet-500/15 to-sky-500/15 text-indigo-300 transition-transform duration-300 group-hover:scale-105">
                <IconMapper name={item.icon} className="h-6 w-6" />
              </div>

              <div>
                <span className="inline-block rounded-md bg-indigo-500/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-indigo-300 border border-indigo-400/20">
                  {item.badge}
                </span>
                <h3 className="mt-2.5 text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
