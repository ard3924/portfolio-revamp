import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Github, ExternalLink, Code2 } from 'lucide-react';

export const ProjectModal = ({ project, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const images = project.images?.length ? project.images : [project.image];

  useEffect(() => {
    const handleKeyDown = event => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') {
        setCurrentIndex(index => (index + 1) % images.length);
      }
      if (event.key === 'ArrowLeft') {
        setCurrentIndex(index => (index - 1 + images.length) % images.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [images.length, onClose]);

  const showPrevious = event => {
    event.stopPropagation();
    setCurrentIndex(index => (index - 1 + images.length) % images.length);
  };

  const showNext = event => {
    event.stopPropagation();
    setCurrentIndex(index => (index + 1) % images.length);
  };

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="presentation"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} project details`}
        className="relative grid max-h-[92vh] w-full max-w-6xl overflow-hidden border border-[var(--border)] bg-[var(--background)] lg:grid-cols-[1.3fr_0.7fr]"
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        onClick={event => event.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project modal"
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center border border-white/20 bg-black/75 text-white transition-colors hover:bg-black hover:border-[var(--accent)]"
        >
          <X size={18} />
        </button>

        {/* Media Preview Column */}
        <div className="relative flex min-h-[260px] items-center justify-center bg-black lg:min-h-[580px]">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentIndex}
              src={images[currentIndex]}
              alt={`${project.title} screenshot ${currentIndex + 1}`}
              className="max-h-[68vh] w-full object-contain p-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            />
          </AnimatePresence>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={showPrevious}
                aria-label="Previous screenshot"
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-white/20 bg-black/75 text-white transition-colors hover:bg-black hover:border-[var(--accent)]"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next screenshot"
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-white/20 bg-black/75 text-white transition-colors hover:bg-black hover:border-[var(--accent)]"
              >
                <ChevronRight size={20} />
              </button>

              {/* Progress Dots */}
              <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
                {images.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setCurrentIndex(index)}
                    aria-label={`Jump to screenshot ${index + 1}`}
                    aria-pressed={currentIndex === index}
                    className={`h-1.5 transition-all ${
                      currentIndex === index ? 'w-8 bg-[var(--accent)]' : 'w-2 bg-white/40'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Details Column */}
        <div className="overflow-y-auto p-6 sm:p-8 lg:p-10">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--accent)] font-semibold">
              Screenshot {String(currentIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {project.projectType && (
                <span className="border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-[var(--muted)]">
                  {project.projectType}
                </span>
              )}
              <span className="border border-[var(--border)] px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-[var(--muted)]">
                {project.category}
              </span>
            </div>
          </div>

          <h3 className="mb-3 text-2xl font-semibold leading-tight tracking-[-0.04em] text-[var(--foreground)] sm:text-3xl">
            {project.title}
          </h3>

          {project.tagline && (
            <p className="mb-5 text-sm font-medium text-[var(--accent)]">
              {project.tagline}
            </p>
          )}

          <p className="mb-8 text-sm leading-7 text-[var(--muted)]">
            {project.description}
          </p>

          {/* Technologies */}
          <div className="mb-9">
            <p className="mb-3 flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[var(--subtle)] font-medium">
              <Code2 size={13} className="text-[var(--accent)]" />
              Technologies Used
            </p>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map(technology => (
                <span
                  key={technology}
                  className="border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--muted)]"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>

          {/* Action Links */}
          <div className="flex flex-wrap gap-4 border-t border-[var(--border)] pt-6">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface-raised)] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Github size={15} /> Source Code <ExternalLink size={12} />
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[var(--accent)] bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-foreground)] transition-colors hover:bg-transparent hover:text-[var(--foreground)]"
              >
                Live Demo <ExternalLink size={12} />
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
