import { CERTIFICATIONS } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import IconMapper from './IconMapper';
import SectionHeading from './SectionHeading';

export default function Certifications() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="certifications" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Certifications"
          title="Verified Credentials"
          subtitle="Industry certifications and campus developer community programs."
        />

        <div
          ref={ref}
          className={`reveal ${isVisible ? 'is-visible' : ''} grid grid-cols-1 md:grid-cols-2 gap-6`}
        >
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.id}
              className="glass-card-hover group relative overflow-hidden p-6 sm:p-7"
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-indigo-500/10 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
              <div className="relative flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-sky-400/25 bg-gradient-to-br from-sky-500/20 to-indigo-500/20 text-sky-300">
                  <IconMapper name={cert.icon} className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{cert.title}</h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300 mt-1">
                    {cert.issuer}
                  </p>
                  <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
                    {cert.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
