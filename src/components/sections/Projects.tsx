import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Eye,
  FolderGit2,
  Info,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROJECTS } from '../../data/portfolio';
import type { ProjectItem, ProjectStatus } from '../../types/portfolio';
import { SectionHeading } from '../ui/SectionHeading';
import { GitHubIcon } from '../ui/SocialIcons';

function getStatusConfig(status: ProjectStatus) {
  switch (status) {
    case 'Completed':
      return {
        label: 'Completed',
        className: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-200',
        Icon: CheckCircle2,
      };
    case 'In Progress':
      return {
        label: 'In Progress',
        className: 'border-amber-400/35 bg-amber-500/15 text-amber-200',
        Icon: Clock,
      };
    case 'Repo Pending':
    default:
      return {
        label: 'Repo Link Pending',
        className: 'border-indigo-400/35 bg-indigo-500/15 text-indigo-200',
        Icon: FolderGit2,
      };
  }
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [filter, setFilter] = useState<string>('All');

  const categories = ['All', 'Java & Backend', 'AI & Python', 'Web Development'];

  const filteredProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((project) => project.category === filter);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="My Projects"
          title="Selected Academic & Personal Projects"
          subtitle="Real projects built with Java, Spring Boot, Python, Flask, Streamlit, MySQL, and frontend web technologies."
        />

        {/* Filter bar */}
        <div
          role="tablist"
          aria-label="Filter projects by domain"
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={filter === category}
              onClick={() => setFilter(category)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                filter === category
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md shadow-indigo-500/25'
                  : 'border border-slate-800 bg-slate-900/60 text-slate-400 hover:border-indigo-400/40 hover:text-slate-100'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Project cards */}
        <motion.div layout className="mt-10 grid gap-8 md:grid-cols-2">
          {filteredProjects.map((project, index) => {
            const statusCfg = getStatusConfig(project.status);
            const StatusIcon = statusCfg.Icon;

            return (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="glass-panel glass-panel-hover group flex flex-col overflow-hidden rounded-2xl"
              >
                {/* Screenshot / preview image */}
                <div className="relative aspect-video overflow-hidden border-b border-slate-800/80 bg-slate-950">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    decoding="async"
                    width={1280}
                    height={720}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090e21]/80 via-transparent to-[#050814]/25"
                    aria-hidden="true"
                  />

                  <span
                    className={`absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold shadow-md shadow-black/40 backdrop-blur-md ${statusCfg.className}`}
                  >
                    <StatusIcon className="h-3.5 w-3.5" />
                    {statusCfg.label}
                  </span>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Preview details for ${project.title}`}
                    className="absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#050814]/75 px-3 py-1.5 text-xs font-medium text-slate-100 backdrop-blur-md transition-all hover:border-indigo-400/50 hover:bg-indigo-500/25"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Details
                  </button>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-widest text-indigo-300">
                    {project.subtitle}
                  </p>
                  <h3 className="mt-1.5 text-xl font-bold text-white transition-colors group-hover:text-blue-200">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {project.description}
                  </p>

                  {/* Tech tags */}
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
                    {project.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-lg border border-slate-700/70 bg-slate-900/70 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-300"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {/* Actions */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-5">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-indigo-500/20 transition-all hover:brightness-110 sm:text-sm"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        View on GitHub
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span
                        title="Add the GitHub repository URL in src/data/portfolio.ts"
                        className="inline-flex items-center gap-2 rounded-xl border border-dashed border-slate-700 bg-slate-900/50 px-4 py-2 text-xs font-medium text-slate-400 sm:text-sm"
                      >
                        <GitHubIcon className="h-4 w-4 text-slate-500" />
                        {project.githubPlaceholderLabel ?? '[Add repository URL]'}
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/60 px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-indigo-400/50 hover:text-white sm:text-sm"
                    >
                      Project Info
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        <p className="mt-8 flex items-center justify-center gap-2 text-center text-xs text-slate-500">
          <Info className="h-3.5 w-3.5 shrink-0 text-indigo-400" />
          <span>
            Preview graphics are illustrative UI representations. Drop your real project screenshots into{' '}
            <code className="rounded bg-slate-800/80 px-1.5 py-0.5 font-mono text-[11px] text-slate-300">
              public/projects/
            </code>{' '}
            at any time to replace them.
          </span>
        </p>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-indigo-400/25 bg-[#090e21] shadow-2xl shadow-black/70"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-[#050814]/80 text-slate-200 backdrop-blur-md transition-colors hover:border-indigo-400/50 hover:text-white"
              >
                <X className="h-4.5 w-4.5" />
              </button>

              <div className="relative aspect-video overflow-hidden border-b border-slate-800/80 bg-slate-950">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#090e21] to-transparent px-5 py-3">
                  <p className="text-[11px] text-slate-300/90">
                    Illustrative UI preview — replace with your actual app screenshot in{' '}
                    <code className="font-mono text-indigo-200">{selectedProject.image}</code>
                  </p>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <p className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-300">
                  {selectedProject.subtitle}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 text-2xl font-bold text-white"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {selectedProject.description}
                </p>

                <div className="mt-6">
                  <h4 className="font-mono text-xs font-medium uppercase tracking-widest text-slate-400">
                    Documented Features
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {selectedProject.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-slate-200"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <h4 className="font-mono text-xs font-medium uppercase tracking-widest text-slate-400">
                    Technologies
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-indigo-400/25 bg-indigo-500/10 px-2.5 py-1 font-mono text-xs text-indigo-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {selectedProject.note && (
                  <div className="mt-6 rounded-xl border border-slate-700/70 bg-slate-900/70 p-3.5 text-xs leading-relaxed text-slate-400">
                    <span className="font-semibold text-slate-200">Note: </span>
                    {selectedProject.note}
                  </div>
                )}

                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-5">
                  {selectedProject.githubUrl ? (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition-all hover:brightness-110"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      Open GitHub Repository
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-xl border border-dashed border-slate-700 bg-slate-900/60 px-4 py-2.5 text-sm text-slate-400">
                      <GitHubIcon className="h-4 w-4 text-slate-500" />
                      {selectedProject.githubPlaceholderLabel ?? '[Add repository URL]'}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="ml-auto rounded-xl border border-slate-700/80 px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:border-slate-500 hover:text-white"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
