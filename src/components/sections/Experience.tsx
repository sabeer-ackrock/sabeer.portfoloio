import React from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { portfolioConfig } from '../../config/portfolioConfig';
import { Reveal, SectionHeader } from '../ui/Reveal';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="relative z-20 py-20 sm:py-28">
      <div className="gold-divider mx-auto mb-20 max-w-5xl opacity-50" />

      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Career Trajectory"
          title="Professional Experience"
          subtitle="1.5 years of hands-on software engineering, production deployment, and direct client & business execution."
        />

        {/* Animated Vertical Timeline */}
        <div className="relative mt-16">
          {/* Vertical gold spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-4 w-[1px] bg-gradient-to-b from-[#38BDF8] via-[#38BDF8]/40 to-transparent sm:left-6"
          />

          <div className="space-y-10">
            {portfolioConfig.experience.map((exp, idx) => (
              <Reveal key={exp.id} delay={idx * 0.1}>
                <div className="relative pl-12 sm:pl-16">
                  {/* Timeline Node */}
                  <div
                    aria-hidden="true"
                    className="absolute top-6 left-[9px] flex h-4 w-4 items-center justify-center rounded-full border border-[#38BDF8] bg-[#03040B] shadow-[0_0_16px_rgba(56,189,248,0.55)] sm:left-[17px]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E0F2FE]" />
                  </div>

                  <div className="luxury-glass luxury-glass-hover rounded-3xl p-6 sm:p-8">
                    <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-start">
                      <div>
                        <div className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-[#E0F2FE] uppercase">
                          <Briefcase className="h-3 w-3 text-[#38BDF8]" />
                          <span>{exp.type}</span>
                        </div>
                        <h3 className="mt-3 font-serif text-2xl font-semibold text-[#F5F5F5] sm:text-3xl">
                          {exp.company}
                        </h3>
                        <p className="mt-1 text-sm font-medium tracking-wide text-gold-gradient sm:text-base">
                          {exp.role}
                        </p>
                      </div>

                      <div className="flex flex-col gap-1.5 text-xs text-[#A1A1AA] sm:items-end">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[#E0F2FE]">
                          <Calendar className="h-3.5 w-3.5 text-[#38BDF8]" />
                          {exp.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-[#38BDF8]" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {exp.responsibilities.map((item, rIdx) => (
                        <li
                          key={rIdx}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[#A1A1AA] sm:text-sm"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#38BDF8]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
