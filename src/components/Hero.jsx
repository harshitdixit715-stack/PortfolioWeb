import { ArrowRight, Download, MapPin, Sparkles, User } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import SocialLinks from './SocialLinks';

export default function Hero({ onOpenResume, onNotify }) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-24 pb-16 sm:pt-28 sm:pb-20 overflow-hidden"
    >
      {/* Subtle Ambient Background */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-60" />
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-indigo-600/20 blur-[120px] animate-pulse-slow" />
      <div className="pointer-events-none absolute top-1/3 -right-24 h-80 w-80 rounded-full bg-violet-600/20 blur-[120px] animate-pulse-slow" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-64 w-[36rem] rounded-full bg-sky-500/10 blur-[130px]" />

      <div className="relative mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 text-left">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-4 py-1.5 text-xs sm:text-sm font-medium text-indigo-200 mb-6">
              <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
              <span>B.Tech CSE ({PERSONAL_INFO.graduationSpan})</span>
              <span className="text-slate-500">•</span>
              <span className="inline-flex items-center gap-1 text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-sky-400" />
                {PERSONAL_INFO.university}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
              Hi, I&apos;m{' '}
              <span className="gradient-text">{PERSONAL_INFO.name}</span>
            </h1>

            <p className="mt-4 text-base sm:text-lg lg:text-xl font-semibold text-indigo-200/90 leading-snug">
              {PERSONAL_INFO.role}
            </p>

            <p className="mt-5 max-w-2xl text-base sm:text-lg text-slate-400 leading-relaxed">
              {PERSONAL_INFO.intro}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#projects" className="btn-primary group">
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="btn-secondary group"
              >
                <Download className="h-4 w-4 text-indigo-300 transition-transform duration-300 group-hover:-translate-y-0.5" />
                <span>Download Resume</span>
              </button>
            </div>

            {/* Social Links */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <span className="text-xs font-medium uppercase tracking-widest text-slate-500">
                Connect
              </span>
              <div className="h-px w-8 bg-white/10" />
              <SocialLinks onNotify={onNotify} showLabels />
            </div>
          </div>

          {/* Right Profile Photo Card */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-[22rem] lg:h-[22rem]">
              {/* Gradient Glow Ring */}
              <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-tr from-indigo-500 via-violet-500 to-sky-400 opacity-40 blur-lg" />

              {/* Main Card */}
              <div className="relative h-full w-full rounded-[2rem] border border-white/15 bg-navy-900/90 backdrop-blur-xl p-3 sm:p-4 shadow-2xl flex flex-col justify-between overflow-hidden">
                {/* Inner decorative grid */}
                <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40" />

                {PERSONAL_INFO.profileImage ? (
                  <img
                    src={PERSONAL_INFO.profileImage}
                    alt={`${PERSONAL_INFO.name} profile portrait`}
                    className="relative z-10 h-full w-full rounded-[1.4rem] object-cover object-top"
                  />
                ) : (
                  <div className="relative z-10 flex h-full w-full flex-col items-center justify-center rounded-[1.4rem] border border-white/[0.07] bg-gradient-to-b from-navy-800/80 to-navy-950/90 px-6 text-center">
                    {/* Stylized Avatar Placeholder */}
                    <div className="relative mb-4 flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center rounded-full border border-indigo-400/30 bg-gradient-to-br from-indigo-500/20 via-violet-500/15 to-sky-500/20 shadow-[0_0_40px_rgba(99,102,241,0.2)]">
                      <User className="h-14 w-14 text-indigo-300/90 stroke-[1.5]" />
                      <span className="absolute -bottom-1 right-1 flex h-7 w-7 items-center justify-center rounded-full border border-navy-900 bg-emerald-500/90 text-[10px] font-bold text-white shadow">
                        HD
                      </span>
                    </div>

                    <p className="text-sm font-semibold text-white">
                      {PERSONAL_INFO.name}
                    </p>
                    <p className="mt-1 text-xs font-mono text-indigo-300/90">
                      Profile Photo Placeholder
                    </p>
                    <p className="mt-2 text-[11px] text-slate-400 leading-relaxed max-w-[14rem]">
                      Add <code className="text-indigo-300">public/profile.jpg</code> and set{' '}
                      <code className="text-indigo-300">profileImage</code> in{' '}
                      <code className="text-slate-300">portfolioData.js</code>
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Status Pill placed cleanly below the photo */}
            <div className="mt-4 w-72 sm:w-80 lg:w-[22rem] flex items-center justify-between rounded-xl border border-white/10 bg-navy-900/80 px-4 py-2.5 backdrop-blur-md shadow-lg">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span className="text-xs font-medium text-slate-200">
                  Open to Internships &amp; Collabs
                </span>
              </div>
              <span className="font-mono text-[11px] font-semibold text-indigo-300">
                300+ LC
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
