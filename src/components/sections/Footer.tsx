import React from 'react';
import { ArrowUp, Mail, MessageCircle, Phone } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/SocialIcons';
import { portfolioConfig } from '../../config/portfolioConfig';
import { SJMonogram } from '../ui/SJMonogram';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-20 border-t border-[#38BDF8]/20 bg-[#03040B] py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-5 sm:flex-row sm:px-8">
        {/* Left: Monogram & Tagline */}
        <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:text-left">
          <SJMonogram size={42} />
          <div>
            <p className="font-serif text-base font-semibold tracking-wide text-[#E0F2FE]">
              Designed with purpose. Developed with passion.
            </p>
            <p className="mt-0.5 text-xs text-[#A1A1AA]">
              Copyright &copy; {portfolioConfig.personal.name}. All rights reserved.
            </p>
          </div>
        </div>

        {/* Right: Socials & Back-to-top */}
        <div className="flex items-center gap-3">
          <a
            href={portfolioConfig.contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#111111] text-[#A1A1AA] transition-colors hover:border-[#38BDF8]/60 hover:text-[#E0F2FE]"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <a
            href={portfolioConfig.contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#111111] text-[#A1A1AA] transition-colors hover:border-[#38BDF8]/60 hover:text-[#E0F2FE]"
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${portfolioConfig.contact.email}`}
            aria-label="Email"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#111111] text-[#A1A1AA] transition-colors hover:border-[#38BDF8]/60 hover:text-[#E0F2FE]"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={`https://wa.me/${portfolioConfig.contact.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#111111] text-[#A1A1AA] transition-colors hover:border-[#38BDF8]/60 hover:text-[#E0F2FE]"
          >
            <MessageCircle className="h-4 w-4" />
          </a>
          <a
            href={`tel:${portfolioConfig.contact.phoneRaw}`}
            aria-label="Call"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#111111] text-[#A1A1AA] transition-colors hover:border-[#38BDF8]/60 hover:text-[#E0F2FE]"
          >
            <Phone className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="ml-2 flex h-10 w-10 items-center justify-center rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/12 text-[#E0F2FE] transition-all hover:bg-[#38BDF8] hover:text-[#03040B]"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
