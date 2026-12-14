import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Layers, Lightbulb, Target, Wrench, X } from 'lucide-react';
import type { ProjectItem } from '../../config/portfolioConfig';
import { ProjectMockup } from './ProjectMockup';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const statusBadgeStyles: Record<ProjectItem['status'], string> = {
  Completed: 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300',
  Ongoing: 'border-[#38BDF8]/45 bg-[#38BDF8]/15 text-[#E0F2FE]',
  Proposed: 'border-sky-400/35 bg-sky-400/10 text-sky-300',
};

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="luxury-glass relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#38BDF8]/30 bg-[#0B0B0B] p-6 sm:p-8"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="sticky top-0 float-right z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#121212] text-[#F5F5F5] transition-colors hover:border-[#38BDF8] hover:text-[#E0F2FE]"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Header */}
            <div className="pr-12">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-[#E0F2FE] uppercase">
                  {project.category}
                </span>
                <span
                  className={`rounded-full border px-3 py-1 font-mono text-[10px] tracking-[0.18em] uppercase ${statusBadgeStyles[project.status]}`}
                >
                  {project.status}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 font-serif text-3xl font-semibold text-[#F5F5F5] sm:text-4xl"
              >
                {project.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#A1A1AA] sm:text-base">
                {project.subtitle}
              </p>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/45 bg-[#38BDF8]/15 px-5 py-2 text-xs font-semibold tracking-wider text-[#E0F2FE] uppercase transition-colors hover:bg-[#38BDF8] hover:text-[#03040B]"
                >
                  <span>Visit Live System</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>

            {/* Screenshot / Interactive Preview */}
            <div className="mt-6 h-56 overflow-hidden rounded-2xl border border-[#38BDF8]/20 sm:h-68">
              <ProjectMockup project={project} />
            </div>

            {/* Overview */}
            <div className="mt-7 space-y-6">
              <div>
                <h4 className="mb-2 flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-[#38BDF8] uppercase">
                  <Layers className="h-4 w-4" />
                  Project Overview
                </h4>
                <p className="text-sm leading-relaxed text-[#F5F5F5]/90 sm:text-base">
                  {project.overview}
                </p>
              </div>

              {/* Problem & Solution */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-[#111111]/90 p-5">
                  <h4 className="mb-2 flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#E0F2FE] uppercase">
                    <Target className="h-4 w-4 text-[#38BDF8]" />
                    Business Problem
                  </h4>
                  <p className="text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
                    {project.businessProblem}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#38BDF8]/20 bg-[#111111]/90 p-5">
                  <h4 className="mb-2 flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#E0F2FE] uppercase">
                    <Lightbulb className="h-4 w-4 text-[#38BDF8]" />
                    {project.status === 'Proposed' ? 'Proposed Solution' : 'Implemented Solution'}
                  </h4>
                  <p className="text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Core Features */}
              <div>
                <h4 className="mb-3 flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-[#38BDF8] uppercase">
                  <CheckCircle2 className="h-4 w-4" />
                  Core Features
                </h4>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {project.coreFeatures.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-2.5 rounded-xl border border-white/8 bg-[#121212] px-3.5 py-2.5 text-xs text-[#F5F5F5] sm:text-sm"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contribution */}
              <div className="rounded-2xl border border-[#38BDF8]/20 bg-gradient-to-r from-[#38BDF8]/8 to-transparent p-5">
                <h4 className="mb-2 flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-[#E0F2FE] uppercase">
                  <Wrench className="h-4 w-4 text-[#38BDF8]" />
                  My Contribution
                </h4>
                <p className="text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
                  {project.contribution}
                </p>
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="mb-2.5 font-mono text-xs tracking-[0.18em] text-[#A1A1AA] uppercase">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#38BDF8]/30 bg-[#121212] px-3.5 py-1.5 text-xs font-medium text-[#E0F2FE]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
