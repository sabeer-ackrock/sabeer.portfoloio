import React from 'react';

const items = [
  'FULL STACK ENGINEERING',
  'MERN STACK ARCHITECTURE',
  'ENTERPRISE CRM & ERP',
  'LINUX & NGINX DEVOPS',
  'CLIENT ACQUISITION & DEMOS',
  'END-TO-END SOFTWARE DELIVERY',
  'SCALABLE BUSINESS SOLUTIONS',
];

export const KineticMarquee: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="relative z-20 overflow-hidden border-y border-white/10 bg-[#0A0A0C]/90 py-3.5 backdrop-blur-md"
    >
      <div className="animate-marquee items-center gap-8">
        {[...items, ...items].map((label, idx) => (
          <div key={idx} className="flex shrink-0 items-center gap-8">
            <span className="font-mono text-[11px] font-medium tracking-[0.28em] text-[#A1A1AA] uppercase">
              {label}
            </span>
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: 'var(--accent-primary)' }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};
