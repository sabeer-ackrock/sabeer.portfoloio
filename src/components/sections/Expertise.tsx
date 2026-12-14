import React from 'react';
import {
  Briefcase,
  ClipboardList,
  Cloud,
  Code2,
  CreditCard,
  Database,
  GitBranch,
  Globe,
  Headphones,
  KeyRound,
  Layers,
  Lock,
  Mail,
  MapPin,
  MonitorSmartphone,
  Presentation,
  QrCode,
  Rocket,
  Server,
  ShieldCheck,
  Terminal,
  TrendingUp,
  Users,
  Webhook,
} from 'lucide-react';
import { portfolioConfig } from '../../config/portfolioConfig';
import { Reveal, SectionHeader } from '../ui/Reveal';

const categoryIcons: Record<string, React.ReactNode> = {
  frontend: <MonitorSmartphone className="h-5 w-5 text-[#38BDF8]" />,
  backend: <Server className="h-5 w-5 text-[#38BDF8]" />,
  database: <Database className="h-5 w-5 text-[#38BDF8]" />,
  devops: <Cloud className="h-5 w-5 text-[#38BDF8]" />,
  integrations: <Webhook className="h-5 w-5 text-[#38BDF8]" />,
  business: <Briefcase className="h-5 w-5 text-[#38BDF8]" />,
};

const getSkillIcon = (key: string): React.ReactNode => {
  const cls = 'h-3.5 w-3.5 text-[#38BDF8] shrink-0';
  switch (key) {
    case 'react':
    case 'js':
    case 'ts':
    case 'html':
    case 'css':
    case 'tailwind':
      return <Code2 className={cls} />;
    case 'responsive':
      return <MonitorSmartphone className={cls} />;
    case 'node':
    case 'express':
    case 'python':
    case 'django':
      return <Server className={cls} />;
    case 'api':
    case 'axios':
    case 'postman':
      return <Webhook className={cls} />;
    case 'jwt':
      return <KeyRound className={cls} />;
    case 'security':
      return <Lock className={cls} />;
    case 'mongo':
    case 'mongoose':
    case 'atlas':
    case 'sql':
      return <Database className={cls} />;
    case 'git':
    case 'github':
      return <GitBranch className={cls} />;
    case 'linux':
    case 'ubuntu':
    case 'ssh':
    case 'pm2':
      return <Terminal className={cls} />;
    case 'nginx':
    case 'vercel':
    case 'dns':
      return <Globe className={cls} />;
    case 'payment':
      return <CreditCard className={cls} />;
    case 'mail':
      return <Mail className={cls} />;
    case 'maps':
      return <MapPin className={cls} />;
    case 'barcode':
      return <QrCode className={cls} />;
    case 'briefcase':
      return <Briefcase className={cls} />;
    case 'trending':
      return <TrendingUp className={cls} />;
    case 'users':
    case 'handshake':
      return <Users className={cls} />;
    case 'presentation':
      return <Presentation className={cls} />;
    case 'clipboard':
      return <ClipboardList className={cls} />;
    case 'headset':
      return <Headphones className={cls} />;
    case 'rocket':
      return <Rocket className={cls} />;
    default:
      return <ShieldCheck className={cls} />;
  }
};

export const Expertise: React.FC = () => {
  return (
    <section id="expertise" className="relative z-20 py-20 sm:py-28">
      <div className="gold-divider mx-auto mb-20 max-w-5xl opacity-50" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Technical & Business Mastery"
          title="Capabilities Built for Scale"
          subtitle="A curated stack spanning modern frontend engineering, resilient backend architecture, Linux production deployment, and commercial client delivery."
        />

        {/* Luxury Bento Grid */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {portfolioConfig.expertise.map((category, idx) => {
            const isWide = category.span === 'wide';
            return (
              <Reveal
                key={category.id}
                delay={idx * 0.06}
                className={isWide ? 'md:col-span-2 lg:col-span-2' : 'col-span-1'}
              >
                <div className="luxury-glass luxury-glass-hover group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-6 sm:p-7">
                  {/* Subtle corner light */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full bg-[#38BDF8]/8 blur-3xl transition-opacity duration-500 group-hover:bg-[#38BDF8]/15"
                  />

                  <div>
                    <div className="mb-5 flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#38BDF8]/30 bg-[#38BDF8]/10">
                          {categoryIcons[category.id] || <Layers className="h-5 w-5 text-[#38BDF8]" />}
                        </div>
                        <div>
                          <h3 className="font-serif text-xl font-semibold text-[#F5F5F5] sm:text-2xl">
                            {category.title}
                          </h3>
                          <p className="mt-0.5 text-xs text-[#A1A1AA]">{category.subtitle}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      {category.skills.map((skill) => (
                        <div
                          key={skill.name}
                          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#0A0A0A]/80 px-3.5 py-2 text-xs font-medium text-[#F5F5F5] transition-all duration-300 hover:border-[#38BDF8]/50 hover:bg-[#38BDF8]/10 hover:text-[#E0F2FE]"
                        >
                          {getSkillIcon(skill.iconKey)}
                          <span>{skill.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
