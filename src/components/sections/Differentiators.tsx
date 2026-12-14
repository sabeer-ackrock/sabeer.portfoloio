import React from 'react';
import { Compass, Cpu, Handshake, ShieldCheck } from 'lucide-react';
import { portfolioConfig } from '../../config/portfolioConfig';
import { Reveal, SectionHeader } from '../ui/Reveal';

const diffIcons = [
  <Cpu key="cpu" className="h-6 w-6 text-[#38BDF8]" strokeWidth={1.5} />,
  <Compass key="compass" className="h-6 w-6 text-[#38BDF8]" strokeWidth={1.5} />,
  <Handshake key="handshake" className="h-6 w-6 text-[#38BDF8]" strokeWidth={1.5} />,
  <ShieldCheck key="shield" className="h-6 w-6 text-[#38BDF8]" strokeWidth={1.5} />,
];

export const Differentiators: React.FC = () => {
  return (
    <section className="relative z-20 py-20 sm:py-28">
      <div className="gold-divider mx-auto mb-20 max-w-5xl opacity-50" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Value Proposition"
          title="More Than Just a Developer."
          subtitle="Combining engineering discipline with commercial awareness so every line of code serves a measurable business objective."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {portfolioConfig.differentiators.map((item, idx) => (
            <Reveal key={item.number} delay={idx * 0.08}>
              <div className="luxury-glass luxury-glass-hover group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#38BDF8]/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />

                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#38BDF8]/30 bg-[#38BDF8]/10">
                      {diffIcons[idx]}
                    </div>
                    <span className="font-serif text-3xl font-semibold text-[#38BDF8]/25 transition-colors group-hover:text-[#38BDF8]/55">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-semibold text-[#F5F5F5]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 h-[1px] w-10 bg-[#38BDF8]/40 transition-all duration-500 group-hover:w-full group-hover:bg-[#38BDF8]/70" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
