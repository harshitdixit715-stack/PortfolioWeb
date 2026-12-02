import { ArrowUp } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';
import SocialLinks from './SocialLinks';

export default function Footer({ onNotify }) {
  return (
    <footer className="border-t border-white/[0.08] bg-navy-950/80 backdrop-blur-lg">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="text-sm font-semibold text-white">
              Designed &amp; Developed by{' '}
              <span className="gradient-text">{PERSONAL_INFO.name}</span>
            </p>
            <p className="mt-1 text-xs text-slate-400">
              B.Tech CSE ({PERSONAL_INFO.graduationSpan}) · {PERSONAL_INFO.university}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {NAV_LINKS.slice(0, 5).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-slate-400 transition hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <SocialLinks onNotify={onNotify} size="sm" />
            <a
              href="#hero"
              aria-label="Back to top"
              title="Back to top"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:-translate-y-0.5 hover:border-indigo-400/40 hover:text-white"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
