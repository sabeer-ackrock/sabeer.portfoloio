import React from 'react';
import { CheckCircle2, User } from 'lucide-react';
import { portfolioConfig } from '../../config/portfolioConfig';
import { Reveal, SectionHeader } from '../ui/Reveal';

export const About: React.FC = () => {
  return (
    <section id="about" className="relative z-20 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Portrait Frame */}
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-3xl bg-[radial-gradient(circle_at_30%_30%,rgba(56,189,248,0.16),transparent_65%)] blur-xl"
              />
              <div className="luxury-glass relative overflow-hidden rounded-3xl p-3">
                <div className="relative flex aspect-[4/4.6] w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#38BDF8]/20 bg-gradient-to-br from-[#141414] via-[#0B0B0B] to-[#03040B]">
                  {portfolioConfig.personal.aboutPortraitUrl ? (
                    <img
                      src={portfolioConfig.personal.aboutPortraitUrl}
                      alt={`${portfolioConfig.personal.name} portrait`}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-4 px-6 text-center">
                      <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-[#38BDF8]/30 bg-[#121212] shadow-[0_0_40px_rgba(56,189,248,0.12)]">
                        <User className="h-10 w-10 text-[#38BDF8]/80" strokeWidth={1.4} />
                      </div>
                      <div className="space-y-1">
                        <p className="font-serif text-lg text-[#E0F2FE]">
                          Professional Photograph
                        </p>
                        <p className="max-w-[240px] text-xs leading-relaxed text-[#A1A1AA]">
                          Configure <code className="text-[#38BDF8]">aboutPortraitUrl</code> in{' '}
                          <code className="text-[#38BDF8]">portfolioConfig.ts</code>
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Subtle corner accent */}
                  <div className="absolute top-4 left-4 rounded-full border border-[#38BDF8]/30 bg-[#03040B]/80 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-[#E0F2FE] uppercase backdrop-blur-md">
                    B.E. CSE &bull; 2025
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Editorial Narrative */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <SectionHeader
              eyebrow="About Me"
              title={portfolioConfig.about.heading}
              align="left"
            />

            <div className="space-y-4">
              {portfolioConfig.about.paragraphs.map((text, idx) => (
                <Reveal key={idx} delay={0.08 * (idx + 1)}>
                  <p className="text-base leading-relaxed text-[#A1A1AA] sm:text-[17px]">
                    {text}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.3}>
              <div className="mt-2 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                {portfolioConfig.about.pillars.map((pillar) => (
                  <div
                    key={pillar.label}
                    className="rounded-2xl border border-[#38BDF8]/20 bg-[#111111]/85 p-4 transition-colors hover:border-[#38BDF8]/45"
                  >
                    <div className="mb-2 flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#38BDF8]" />
                      <span className="font-mono text-[10px] tracking-[0.16em] text-[#38BDF8] uppercase">
                        {pillar.label}
                      </span>
                    </div>
                    <p className="text-xs font-medium leading-relaxed text-[#F5F5F5]">
                      {pillar.value}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
