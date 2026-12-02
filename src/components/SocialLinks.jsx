import { SOCIAL_LINKS } from '../data/portfolioData';
import IconMapper from './IconMapper';

export default function SocialLinks({ onNotify, size = 'md', showLabels = false }) {
  const sizeClasses =
    size === 'sm' ? 'h-9 w-9 text-xs' : 'h-11 w-11 text-sm';

  const handleClick = (e, item) => {
    if (!item.url) {
      e.preventDefault();
      onNotify?.(item.placeholderNote);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      {SOCIAL_LINKS.map((item) => {
        const isConfigured = Boolean(item.url);
        return (
          <a
            key={item.id}
            href={isConfigured ? item.url : '#'}
            target={isConfigured ? '_blank' : undefined}
            rel={isConfigured ? 'noopener noreferrer' : undefined}
            onClick={(e) => handleClick(e, item)}
            aria-label={`${item.name}${isConfigured ? '' : ' (placeholder link)'}`}
            title={isConfigured ? `Visit ${item.name}` : `${item.name} (Add URL in portfolioData.js)`}
            className={`group inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] ${
              showLabels ? 'px-4 py-2.5' : sizeClasses
            } text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-400/40 hover:bg-indigo-500/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400`}
          >
            <IconMapper
              name={item.icon}
              className="h-4 w-4 transition-transform duration-300 group-hover:scale-110"
            />
            {showLabels && <span className="font-medium">{item.name}</span>}
          </a>
        );
      })}
    </div>
  );
}
