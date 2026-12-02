import { useScrollReveal } from '../hooks/useScrollReveal';

export default function SectionHeading({ eyebrow, title, subtitle, align = 'left' }) {
  const { ref, isVisible } = useScrollReveal();
  const alignClasses = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div
      ref={ref}
      className={`reveal ${isVisible ? 'is-visible' : ''} max-w-2xl mb-12 ${alignClasses}`}
    >
      <div
        className={`inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3.5 py-1 text-xs font-medium tracking-wider uppercase text-indigo-300 mb-4`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
        {eyebrow}
      </div>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base sm:text-lg text-slate-400 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
