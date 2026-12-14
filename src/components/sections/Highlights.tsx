import React from 'react';
import { Briefcase, Code2, Layers, Rocket } from 'lucide-react';
import { portfolioConfig } from '../../config/portfolioConfig';
import { Reveal } from '../ui/Reveal';
import { LuxuryTiltCard } from '../ui/LuxuryTiltCard';

const iconMap: Record<string, React.ReactNode> = {
  exp: <Briefcase className="h-5 w-5 text-[#38BDF8]" />,
  fullstack: <Code2 className="h-5 w-5 text-[#38BDF8]" />,
  delivery: <Rocket className="h-5 w-5 text-[#38BDF8]" />,
  business: <Layers className="h-5 w-5 text-[#38BDF8]" />,
};

export const Highlights: React.FC = () => {
  return (
    <section aria-label="Professional Highlights" className="relative z-20 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {portfolioConfig.highlights.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.08}>
              <LuxuryTiltCard intensity={5} className="h-full rounded-2xl">
                <div className="luxury-glass luxury-glass-hover group relative h-full overflow-hidden rounded-2xl p-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 h-28 w-28 rounded-full bg-[#38BDF8]/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                />
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#38BDF8]/25 bg-[#38BDF8]/10">
                    {iconMap[item.id]}
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#A1A1AA]/70 uppercase">
                    0{idx + 1}
                  </span>
                </div>
                <p className="font-serif text-2xl font-semibold tracking-tight text-gold-gradient sm:text-[26px]">
                  {item.metric}
                </p>
                <h3 className="mt-1 text-sm font-semibold tracking-wide text-[#F5F5F5]">
                  {item.label}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                  {item.detail}
                </p>
              </div>
              </LuxuryTiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
