import React from 'react';
import type { ProjectItem } from '../../config/portfolioConfig';

interface ProjectMockupProps {
  project: ProjectItem;
  className?: string;
}

export const ProjectMockup: React.FC<ProjectMockupProps> = ({ project, className = '' }) => {
  if (project.screenshotUrl) {
    return (
      <img
        src={project.screenshotUrl}
        alt={`${project.title} preview`}
        loading="lazy"
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  // Bespoke luxury UI wireframe dashboard preview tailored per project type
  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#141414] via-[#0B0B0B] to-[#03040B] p-4 select-none ${className}`}
    >
      {/* Ambient gold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-[#38BDF8]/15 blur-2xl"
      />

      {/* Top Window Chrome */}
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#38BDF8]/60" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
        </div>
        <span className="rounded-md border border-[#38BDF8]/25 bg-[#38BDF8]/10 px-2 py-0.5 font-mono text-[9px] tracking-widest text-[#E0F2FE] uppercase">
          {project.category}
        </span>
      </div>

      {/* Dashboard Body */}
      <div className="my-3 grid flex-1 grid-cols-12 gap-2.5">
        {/* Mini Sidebar */}
        <div className="col-span-3 flex flex-col gap-1.5 rounded-lg border border-white/5 bg-[#0F0F0F] p-2">
          <div className="h-2 w-full rounded bg-[#38BDF8]/40" />
          <div className="h-1.5 w-4/5 rounded bg-white/10" />
          <div className="h-1.5 w-3/4 rounded bg-white/10" />
          <div className="h-1.5 w-5/6 rounded bg-white/10" />
          <div className="mt-auto h-3 w-full rounded bg-[#38BDF8]/15" />
        </div>

        {/* Main Workspace */}
        <div className="col-span-9 flex flex-col gap-2">
          {/* Metric Pills */}
          <div className="grid grid-cols-3 gap-1.5">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="rounded-lg border border-white/8 bg-[#121212] p-2"
              >
                <div className="h-1.5 w-8 rounded bg-white/15" />
                <div className="mt-1.5 h-2.5 w-12 rounded bg-gradient-to-r from-[#E0F2FE]/70 to-[#38BDF8]/50" />
              </div>
            ))}
          </div>

          {/* Chart / Workflow Block */}
          <div className="flex flex-1 flex-col justify-between rounded-lg border border-[#38BDF8]/15 bg-[#101010] p-2.5">
            <div className="flex items-center justify-between">
              <div className="h-1.5 w-20 rounded bg-[#E0F2FE]/30" />
              <div className="h-1.5 w-8 rounded bg-[#38BDF8]/40" />
            </div>

            {project.mockupType === 'erp' || project.mockupType === 'hospital' ? (
              <div className="mt-2 flex items-end gap-1.5 h-12">
                {[45, 72, 58, 88, 65, 95, 78].map((h, idx) => (
                  <div
                    key={idx}
                    style={{ height: `${h}%` }}
                    className="flex-1 rounded-t bg-gradient-to-t from-[#38BDF8]/25 to-[#E0F2FE]/70"
                  />
                ))}
              </div>
            ) : (
              <div className="mt-2 space-y-1.5">
                {[0, 1, 2].map((row) => (
                  <div
                    key={row}
                    className="flex items-center justify-between rounded bg-white/[0.03] px-2 py-1"
                  >
                    <div className="h-1.5 w-16 rounded bg-white/20" />
                    <div className="h-1.5 w-10 rounded bg-[#38BDF8]/50" />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer Note */}
      <div className="flex items-center justify-between text-[9px] font-mono tracking-wider text-[#A1A1AA]/70">
        <span>INTERFACE PREVIEW</span>
        <span className="text-[#38BDF8]/80">SCREENSHOT SLOT</span>
      </div>
    </div>
  );
};
