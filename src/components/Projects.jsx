import React, { useState, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { projects } from '../data/portfolioData.js';
import { ProjectModal } from './ProjectModal.jsx';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 55, damping: 22 },
  },
};

export const Projects = memo(() => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ['All', 'Full Stack', 'AI & Machine Learning'];

  const formattedProjects = projects.map((project, index) => ({
    ...project,
    number: String(index + 1).padStart(2, '0'),
  }));

  const filteredProjects =
    activeFilter === 'All'
      ? formattedProjects
      : formattedProjects.filter(project => project.category === activeFilter);

  return (
    <section id="projects" className="bg-[var(--background)] py-[var(--section-space)]">
      <div className="container">
        {/* Section Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mb-12"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
            04 / Projects
          </p>
          <div className="grid gap-6 md:grid-cols-[1fr_1.2fr] md:items-end">
            <h2 className="text-4xl font-semibold leading-[1.02] tracking-[-0.05em] md:text-6xl">
              Personal &amp;
              <br />
              academic projects.
            </h2>
            <p className="max-w-md text-sm leading-7 text-[var(--muted)] md:justify-self-end">
              Seven personal and academic applications built across the MERN stack, Python, PostgreSQL, and applied AI tools. Select any project to view screenshots and implementation details.
            </p>
          </div>
        </motion.div>

        {/* Filter Pills */}
        <div className="mb-10 flex flex-wrap gap-2.5" aria-label="Filter projects">
          {categories.map(category => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveFilter(category)}
              aria-pressed={activeFilter === category}
              className={`border px-4 py-2 text-xs uppercase tracking-[0.12em] font-medium transition-colors ${
                activeFilter === category
                  ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-foreground)]'
                  : 'border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--foreground)]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map(project => (
              <motion.article
                key={project.title}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="group flex flex-col justify-between overflow-hidden border border-[var(--border)] bg-[var(--surface)] text-left transition-colors duration-200 hover:border-[var(--accent)] hover:bg-[var(--surface-raised)]"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="flex flex-1 flex-col text-left"
                >
                {/* Screenshot */}
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--background)]">
                  <img
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    {/* Metadata Header */}
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-mono text-[var(--subtle)]">
                        / {project.number}
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        {project.projectType && (
                          <span className="border border-[var(--border)] bg-[var(--background)] px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-[var(--muted)]">
                            {project.projectType}
                          </span>
                        )}
                        <span className="border border-[var(--border)] px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
                          {project.category}
                        </span>
                      </div>
                    </div>

                    {/* Title & Arrow */}
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-xl font-semibold tracking-tight text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors sm:text-2xl">
                        {project.title}
                      </h3>
                      <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center border border-[var(--border)] bg-[var(--background)] text-[var(--accent)] transition-colors group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-foreground)]">
                        <ArrowUpRight size={15} />
                      </span>
                    </div>

                    {project.tagline && (
                      <p className="mt-2 text-xs font-medium text-[var(--accent)] line-clamp-1">
                        {project.tagline}
                      </p>
                    )}

                    <p className="mt-3 line-clamp-3 text-xs sm:text-sm leading-6 text-[var(--muted)]">
                      {project.description}
                    </p>
                  </div>

                  {/* Technology Tags */}
                  <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-4 text-[11px] text-[var(--subtle)]">
                    {project.technologies.slice(0, 5).map(tech => (
                      <span key={tech} className="border border-[var(--border)] bg-[var(--background)] px-2 py-1">
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 5 && (
                      <span className="font-mono text-[10px] text-[var(--muted)]">
                        +{project.technologies.length - 5}
                      </span>
                    )}
                  </div>
                </div>
                </button>
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mx-6 mb-6 inline-flex w-fit items-center gap-2 border-b-2 border-[var(--accent)] pb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)] transition-colors hover:text-[var(--foreground)] sm:mx-8"
                  >
                    Live Demo
                    <ExternalLink size={13} />
                  </a>
                )}
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* GitHub Explorer Link */}
        <div className="mt-12 flex justify-end">
          <a
            href="https://github.com/ard3924"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 border-b-2 border-[var(--border)] pb-2 text-xs uppercase tracking-[0.16em] font-semibold transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <span>View Repositories on GitHub</span>
            <ExternalLink size={14} className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>

      {/* Interactive Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
});
