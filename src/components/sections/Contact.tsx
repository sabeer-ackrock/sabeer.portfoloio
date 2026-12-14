import React from 'react';
import {
  ArrowUpRight,
  Download,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { portfolioConfig } from '../../config/portfolioConfig';
import { Reveal, SectionHeader } from '../ui/Reveal';
import { LuxuryTiltCard } from '../ui/LuxuryTiltCard';
import { MagneticButton } from '../ui/MagneticButton';
import { GithubIcon, LinkedinIcon } from '../ui/SocialIcons';
import { handleResumeDownload } from '../../utils/resumeDownload';

export const Contact: React.FC = () => {
  const { contact } = portfolioConfig;

  const whatsappDirectHref = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    contact.whatsappDefaultMessage
  )}`;

  return (
    <section id="contact" className="relative z-20 py-20 sm:py-28">
      <div className="gold-divider mx-auto mb-20 max-w-5xl opacity-50" />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Direct Connection"
          title="Let's Build Something Extraordinary."
          subtitle="Open to software engineering opportunities, full-stack development roles, and meaningful technology collaborations."
        />

        {/* Primary 3 Direct Contact Methods: Mail, WhatsApp, Call */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          <Reveal delay={0.05}>
            <LuxuryTiltCard intensity={6} className="h-full rounded-3xl">
              <a
                href={`mailto:${contact.email}`}
                className="luxury-glass luxury-glass-hover group flex h-full flex-col justify-between rounded-3xl p-7"
              >
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-13 w-13 items-center justify-center rounded-2xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8] transition-all duration-300 group-hover:bg-[#38BDF8] group-hover:text-[#03040B]">
                      <Mail className="h-6 w-6" />
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-[#A1A1AA] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E0F2FE]" />
                  </div>
                  <p className="font-mono text-[11px] tracking-[0.2em] text-[#38BDF8] uppercase">
                    Email Directly
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[#F5F5F5]">
                    Send an Email
                  </h3>
                  <p className="mt-2 text-sm text-[#A1A1AA] break-all">
                    {contact.email}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4 font-mono text-xs tracking-wider text-[#E0F2FE] uppercase">
                  Open Mail Client &rarr;
                </div>
              </a>
            </LuxuryTiltCard>
          </Reveal>

          <Reveal delay={0.12}>
            <LuxuryTiltCard intensity={6} className="h-full rounded-3xl">
              <a
                href={whatsappDirectHref}
                target="_blank"
                rel="noopener noreferrer"
                className="luxury-glass luxury-glass-hover group flex h-full flex-col justify-between rounded-3xl p-7"
              >
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-13 w-13 items-center justify-center rounded-2xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8] transition-all duration-300 group-hover:bg-[#38BDF8] group-hover:text-[#03040B]">
                      <MessageCircle className="h-6 w-6" />
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-[#A1A1AA] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E0F2FE]" />
                  </div>
                  <p className="font-mono text-[11px] tracking-[0.2em] text-[#38BDF8] uppercase">
                    WhatsApp
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[#F5F5F5]">
                    Instant Chat
                  </h3>
                  <p className="mt-2 text-sm text-[#A1A1AA]">
                    {contact.phoneDisplay}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4 font-mono text-xs tracking-wider text-[#E0F2FE] uppercase">
                  Message on WhatsApp &rarr;
                </div>
              </a>
            </LuxuryTiltCard>
          </Reveal>

          <Reveal delay={0.19}>
            <LuxuryTiltCard intensity={6} className="h-full rounded-3xl">
              <a
                href={`tel:${contact.phoneRaw}`}
                className="luxury-glass luxury-glass-hover group flex h-full flex-col justify-between rounded-3xl p-7"
              >
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-13 w-13 items-center justify-center rounded-2xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8] transition-all duration-300 group-hover:bg-[#38BDF8] group-hover:text-[#03040B]">
                      <Phone className="h-6 w-6" />
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-[#A1A1AA] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E0F2FE]" />
                  </div>
                  <p className="font-mono text-[11px] tracking-[0.2em] text-[#38BDF8] uppercase">
                    Phone Call
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[#F5F5F5]">
                    Direct Call
                  </h3>
                  <p className="mt-2 text-sm text-[#A1A1AA]">
                    {contact.phoneDisplay}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4 font-mono text-xs tracking-wider text-[#E0F2FE] uppercase">
                  Call Now &rarr;
                </div>
              </a>
            </LuxuryTiltCard>
          </Reveal>
        </div>

        {/* Bottom Executive Bar: Location, Social Profiles & Resume */}
        <Reveal delay={0.25}>
          <div className="luxury-glass mt-8 flex flex-col items-center justify-between gap-6 rounded-3xl px-7 py-6 sm:flex-row">
            <div className="flex flex-col items-center gap-2 text-center sm:items-start sm:text-left">
              <div className="flex items-center gap-2 text-sm font-medium text-[#F5F5F5]">
                <MapPin className="h-4 w-4 text-[#38BDF8]" />
                <span>{contact.location}</span>
              </div>
              <p className="text-xs text-[#A1A1AA]">{contact.availabilityNote}</p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0A0A0A] px-5 py-2.5 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-[#38BDF8]/60 hover:text-[#E0F2FE]"
              >
                <LinkedinIcon className="h-3.5 w-3.5 text-[#38BDF8]" />
                <span>LinkedIn</span>
              </a>

              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0A0A0A] px-5 py-2.5 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-[#38BDF8]/60 hover:text-[#E0F2FE]"
              >
                <GithubIcon className="h-3.5 w-3.5 text-[#38BDF8]" />
                <span>GitHub</span>
              </a>

              <MagneticButton
                onClick={handleResumeDownload}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E0F2FE] via-[#38BDF8] to-[#8B5CF6] px-6 py-2.5 text-xs font-bold tracking-[0.14em] text-[#03040B] uppercase shadow-[0_8px_24px_rgba(56,189,248,0.25)] transition-all hover:shadow-[0_12px_32px_rgba(56,189,248,0.4)]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download Resume</span>
              </MagneticButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
