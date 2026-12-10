import React from 'react';

interface MarqueeItem {
  name: string;
  logo?: string;
}

interface MarqueeProps {
  items: MarqueeItem[];
  className?: string;
}

export const Marquee: React.FC<MarqueeProps> = ({ items, className = '' }) => {
  const doubled = [...items, ...items];

  return (
    <div
      className={`group relative overflow-hidden py-6 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] ${className}`}
    >
      <div className="flex w-max items-center gap-12 animate-rx-marquee">
        {doubled.map((item, idx) => (
          <div
            key={`${item.name}-${idx}`}
            className="flex items-center gap-3 opacity-60 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
          >
            {item.logo ? (
              <img
                src={item.logo}
                alt={item.name}
                className="h-7 w-auto object-contain"
                loading="lazy"
              />
            ) : (
              <span className="h-2 w-2 rounded-[2px] bg-rx-ember" />
            )}
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-rx-cream">
              {item.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
