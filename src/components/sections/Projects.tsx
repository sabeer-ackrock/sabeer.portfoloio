import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { portfolioConfig, type ProjectCategory, type ProjectItem } from '../../config/portfolioConfig';
import { Reveal, SectionHeader } from '../ui/Reveal';
import { LuxuryTiltCard } from '../ui/LuxuryTiltCard';
import { ProjectMockup } from './ProjectMockup';
import { ProjectModal } from './ProjectModal';

const categories: ProjectCategory[] = [
  'All',
  'ERP & CRM',
  'Billing & Retail',
  'Healthcare',
  'Logistics & Service',
  'Blockchain & Web',
];

const statusColors: Record<ProjectItem['status'], string> = {
  Completed: 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300',
  Ongoing: 'border-[#38BDF8]/45 bg-[#38BDF8]/15 text-[#E0F2FE]',
  Proposed: 'border-sky-400/35 bg-sky-400/10 text-sky-300',
};

export const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return portfolioConfig.projects;
    return portfolioConfig.projects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="projects" className="relative z-20 py-20 sm:py-28">
      <div className="gold-divider mx-auto mb-20 max-w-5xl opacity-50" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Selected Systems & Solutions"
          title="Featured Projects"
          subtitle="Production-grade ERP, CRM, billing, healthcare, and logistics systems engineered to solve real operational bottlenecks."
        />

        {/* Category Filter Tabs */}
        <Reveal delay={0.1}>
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-medium tracking-wider uppercase transition-all duration-300 ${
                    active
                      ? 'bg-gradient-to-r from-[#E0F2FE] to-[#38BDF8] font-semibold text-[#03040B] shadow-[0_0_24px_rgba(56,189,248,0.28)]'
                      : 'border border-white/10 bg-[#111111] text-[#A1A1AA] hover:border-[#38BDF8]/40 hover:text-[#F5F5F5]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Project Cards Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {filteredProjects.map((project, idx) => (
            <motion.article
              layout
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              onClick={() => setActiveProject(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveProject(project);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View details for ${project.title}`}
              className="group cursor-pointer rounded-3xl focus-visible:outline-none"
            >
              <LuxuryTiltCard intensity={4} className="flex h-full flex-col overflow-hidden rounded-3xl luxury-glass luxury-glass-hover">
              {/* Dashboard Preview */}
              <div className="relative h-52 overflow-hidden border-b border-white/10">
                <ProjectMockup
                  project={project}
                  className="transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute top-3.5 left-3.5">
                  <span
                    className={`rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] uppercase backdrop-blur-md ${statusColors[project.status]}`}
                  >
                    {project.status}
                  </span>
                </div>
              </div>

              {/* Card Content */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-serif text-2xl font-semibold text-[#F5F5F5] transition-colors group-hover:text-[#E0F2FE]">
                      {project.title}
                    </h3>
                    <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[#111111] text-[#A1A1AA] transition-all duration-300 group-hover:border-[#38BDF8] group-hover:bg-[#38BDF8] group-hover:text-[#03040B]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
                    {project.overview}
                  </p>
                </div>

                {/* Tech Tags */}
                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/8 pt-4">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/8 bg-[#0A0A0A] px-2.5 py-1 font-mono text-[10px] text-[#A1A1AA]"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 4 && (
                    <span className="rounded-lg border border-[#38BDF8]/25 bg-[#38BDF8]/10 px-2.5 py-1 font-mono text-[10px] text-[#E0F2FE]">
                      +{project.techStack.length - 4}
                    </span>
                  )}
                </div>
              </div>
              </LuxuryTiltCard>
            </motion.article>
          ))}
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
};
