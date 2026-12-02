import { CheckCircle2, ExternalLink, Github } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import IconMapper from './IconMapper';
import SectionHeading from './SectionHeading';

export default function Projects({ onNotify }) {
  const { ref, isVisible } = useScrollReveal();

  const handleRepoClick = (e, project) => {
    if (!project.githubUrl) {
      e.preventDefault();
      onNotify?.(
        `GitHub repository URL for "${project.title}" is a placeholder. Add your repo link in src/data/portfolioData.js.`
      );
    }
  };

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Work"
          title="Practical Software Projects"
          subtitle="Hands-on applications built to apply core computer science, layered architecture, and structured programming."
        />

        <div
          ref={ref}
          className={`reveal ${isVisible ? 'is-visible' : ''} grid grid-cols-1 lg:grid-cols-2 gap-7`}
        >
          {PROJECTS.map((project, index) => {
            const hasRepo = Boolean(project.githubUrl);
            return (
              <article
                key={project.id}
                className="glass-card-hover group flex flex-col justify-between overflow-hidden"
              >
                <div>
                  {/* Stylized Header Bar */}
                  <div className="flex items-center justify-between border-b border-white/[0.07] bg-navy-950/70 px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/25 bg-gradient-to-br from-indigo-500/20 to-violet-500/20 text-indigo-300">
                        <IconMapper name={project.icon} className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="text-[11px] font-mono uppercase tracking-wider text-indigo-300">
                          Project 0{index + 1} · {project.category}
                        </span>
                        <h3 className="text-lg sm:text-xl font-bold text-white">
                          {project.title}
                        </h3>
                      </div>
                    </div>

                    <div className="hidden sm:flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                      <span className="h-2.5 w-2.5 rounded-full bg-indigo-500/70" />
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6 sm:p-7 space-y-5">
                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Architectural Highlights */}
                    <ul className="space-y-2">
                      {project.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-400"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-indigo-400 mt-0.5" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Stack Badges */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-indigo-400/20 bg-indigo-500/10 px-3 py-1 text-xs font-mono font-medium text-indigo-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="flex items-center justify-between border-t border-white/[0.07] bg-white/[0.02] px-6 py-4">
                  <span className="text-xs text-slate-400">
                    {hasRepo ? 'Repository available' : 'Repository link placeholder'}
                  </span>

                  <a
                    href={hasRepo ? project.githubUrl : '#'}
                    target={hasRepo ? '_blank' : undefined}
                    rel={hasRepo ? 'noopener noreferrer' : undefined}
                    onClick={(e) => handleRepoClick(e, project)}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-all duration-200 hover:border-indigo-400/40 hover:bg-indigo-500/20"
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub</span>
                    <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
