import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Download, Mail, MapPin, Sparkles, User } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/SocialIcons';
import { portfolioConfig } from '../../config/portfolioConfig';
import { MagneticButton } from '../ui/MagneticButton';
import { LuxuryTiltCard } from '../ui/LuxuryTiltCard';
import { handleResumeDownload } from '../../utils/resumeDownload';

export const Hero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const titles = portfolioConfig.personal.animatedTitles;
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const interval = window.setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, [titles.length, shouldReduceMotion]);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      {/* Cinematic Background Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 luxury-grid-bg opacity-60"
      />
      <div
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(circle, rgba(var(--accent-rgb), 0.18) 0%, rgba(var(--accent-rgb), 0.04) 45%, transparent 72%)',
        }}
        className="aurora-beam pointer-events-none absolute -top-32 left-1/2 h-[560px] w-[760px] -translate-x-1/2 rounded-full blur-3xl"
      />
      <div
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(circle, rgba(var(--accent-light-rgb), 0.09) 0%, transparent 70%)',
        }}
        className="pointer-events-none absolute right-0 bottom-0 h-[440px] w-[440px] rounded-full blur-3xl"
      />

      <div className="relative z-20 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Editorial Typography & CTAs */}
        <div className="flex flex-col items-start lg:col-span-7">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#38BDF8]/30 bg-[#111111]/90 px-4 py-1.5 shadow-[0_0_24px_rgba(56,189,248,0.1)]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#38BDF8]" />
            <span className="font-mono text-[11px] font-medium tracking-[0.28em] text-[#E0F2FE] uppercase">
              {portfolioConfig.personal.shortIntro}
            </span>
          </motion.div>

          <motion.h1
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-4xl leading-[1.02] font-semibold tracking-tight text-[#F5F5F5] sm:text-6xl xl:text-7xl"
          >
            <span className="text-champagne-gradient">{portfolioConfig.personal.name.toUpperCase()}</span>
          </motion.h1>

          {/* Animated Professional Titles */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32 }}
            className="mt-4 flex h-9 items-center overflow-hidden sm:h-10"
          >
            <span className="mr-3 h-[1px] w-7 bg-[#38BDF8]" />
            <AnimatePresence mode="wait">
              <motion.p
                key={titles[titleIndex]}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -14 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="font-mono text-sm font-medium tracking-[0.16em] text-gold-gradient uppercase sm:text-base"
              >
                {titles[titleIndex]}
              </motion.p>
            </AnimatePresence>
          </motion.div>

          {/* Main Tagline */}
          <motion.blockquote
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.42 }}
            className="mt-6 border-l-2 border-[#38BDF8]/70 pl-4 font-serif text-xl leading-snug font-medium text-[#E0F2FE] italic sm:text-2xl lg:text-[28px]"
          >
            &ldquo;{portfolioConfig.personal.tagline}&rdquo;
          </motion.blockquote>

          {/* Supporting Description */}
          <motion.p
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
          >
            {portfolioConfig.personal.supportingDescription}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              onClick={scrollToProjects}
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#E0F2FE] via-[#38BDF8] to-[#8B5CF6] px-7 py-3.5 text-xs font-bold tracking-[0.16em] text-[#03040B] uppercase shadow-[0_10px_35px_rgba(56,189,248,0.28)] transition-all hover:shadow-[0_14px_42px_rgba(56,189,248,0.45)]"
            >
              <span>Explore My Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              onClick={handleResumeDownload}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#38BDF8]/45 bg-[#111111]/85 px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#E0F2FE] uppercase transition-all hover:border-[#38BDF8] hover:bg-[#38BDF8]/12"
            >
              <Download className="h-4 w-4 text-[#38BDF8]" />
              <span>Download Resume</span>
            </MagneticButton>
          </motion.div>

          {/* Social Links & Location */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-9 flex flex-wrap items-center gap-5 border-t border-white/10 pt-6"
          >
            <div className="flex items-center gap-3">
              <a
                href={portfolioConfig.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#111111] text-[#A1A1AA] transition-all hover:border-[#38BDF8]/60 hover:text-[#E0F2FE]"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href={portfolioConfig.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#111111] text-[#A1A1AA] transition-all hover:border-[#38BDF8]/60 hover:text-[#E0F2FE]"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${portfolioConfig.contact.email}`}
                aria-label="Send Email"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#111111] text-[#A1A1AA] transition-all hover:border-[#38BDF8]/60 hover:text-[#E0F2FE]"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>

            <span className="hidden h-5 w-[1px] bg-white/15 sm:block" />

            <div className="flex items-center gap-2 text-xs tracking-wider text-[#A1A1AA]">
              <MapPin className="h-3.5 w-3.5 text-[#38BDF8]" />
              <span>{portfolioConfig.personal.location}</span>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Cinematic Gold-Lit Portrait Placeholder */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
        >
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[420px]">
            {/* Ambient gold rim glow */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-[#38BDF8]/25 via-transparent to-[#E0F2FE]/20 blur-2xl"
            />

            {/* Architectural outer frame with 3D specular tilt */}
            <LuxuryTiltCard intensity={6} className="h-full w-full rounded-[2rem]">
              <div className="luxury-glass relative h-full w-full overflow-hidden rounded-[2rem] p-3">
              <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[1.45rem] border border-[#38BDF8]/25 bg-gradient-to-b from-[#161616] via-[#0C0C0C] to-[#03040B]">
                {portfolioConfig.personal.heroPortraitUrl ? (
                  <img
                    src={portfolioConfig.personal.heroPortraitUrl}
                    alt={portfolioConfig.personal.name}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <>
                    {/* Cinematic studio lighting backdrop */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(56,189,248,0.22)_0%,rgba(56,189,248,0.05)_42%,transparent_72%)]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#03040B] via-[#03040B]/60 to-transparent"
                    />

                    {/* Subtle monogram watermark */}
                    <div className="relative flex flex-col items-center gap-4 px-6 text-center">
                      <div className="flex h-28 w-28 items-center justify-center rounded-full border border-[#38BDF8]/35 bg-[#121212]/90 shadow-[0_0_50px_rgba(56,189,248,0.18)]">
                        <User className="h-12 w-12 text-[#38BDF8]/80" strokeWidth={1.3} />
                      </div>
                      <div className="space-y-1.5">
                        <p className="font-serif text-xl font-medium text-[#E0F2FE]">
                          Executive Portrait
                        </p>
                        <p className="mx-auto max-w-[230px] text-xs leading-relaxed text-[#A1A1AA]">
                          Replace easily via <code className="text-[#38BDF8]">heroPortraitUrl</code> in{' '}
                          <code className="text-[#38BDF8]">portfolioConfig.ts</code>
                        </p>
                      </div>
                    </div>
                  </>
                )}

                {/* Bottom Glass Nameplate */}
                <div className="absolute right-4 bottom-4 left-4 rounded-xl border border-[#38BDF8]/25 bg-[#03040B]/85 px-4 py-3 backdrop-blur-md">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="font-serif text-sm font-semibold tracking-wide text-[#F5F5F5]">
                        {portfolioConfig.personal.name}
                      </p>
                      <p className="font-mono text-[10px] tracking-[0.18em] text-[#38BDF8] uppercase">
                        1.5 Years Experience &bull; MERN &amp; Business Systems
                      </p>
                    </div>
                    <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
                  </div>
                </div>
              </div>
              </div>
            </LuxuryTiltCard>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
