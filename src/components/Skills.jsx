import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { skillGroups } from '../data/portfolioData.js';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 55, damping: 22 },
  },
};

export const Skills = memo(() => {
  return (
    <motion.section
      id="skills"
      className="bg-[var(--background)] py-[var(--section-space)]"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
    >
      <div className="container">
        {/* Section Header */}
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6 border-b border-[var(--border)] pb-7">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.22em] text-[var(--accent)] font-semibold">
              02 / Technical Skills
            </p>
            <h2 className="text-4xl font-semibold tracking-[-0.06em] text-[var(--foreground)] md:text-6xl">
              Technologies &amp; tools.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-6 text-[var(--muted)]">
            Languages, frameworks, databases, cloud platforms, and operational tools used across personal projects, coursework, and day-to-day work.
          </p>
        </div>

        {/* Categorized Technical Toolkit */}
        <div className="border-t border-[var(--border)]">
          {skillGroups.map(group => (
            <motion.div
              key={group.number}
              variants={fadeInUp}
              className="grid gap-6 border-b border-[var(--border)] py-10 md:grid-cols-[70px_1fr_1.8fr] md:gap-10 transition-colors hover:bg-[var(--surface)]/30"
            >
              {/* Category Number */}
              <span className="text-xs font-semibold tracking-widest text-[var(--accent)]">
                {group.number}
              </span>

              {/* Category Details */}
              <div>
                <h3 className="text-xl font-medium tracking-tight text-[var(--foreground)]">
                  {group.category}
                </h3>
                <p className="mt-2 text-xs leading-6 text-[var(--muted)]">
                  {group.description}
                </p>
              </div>

              {/* Skill Badges */}
              <div className="flex flex-wrap content-start gap-2.5">
                {group.skills.map(skill => (
                  <span
                    key={skill.name}
                    className="group inline-flex items-center gap-2.5 border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs text-[var(--muted)] transition-colors duration-200 hover:border-[var(--accent)] hover:bg-[var(--surface-raised)] hover:text-[var(--foreground)]"
                  >
                    {skill.icon && (
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center">
                        <img
                          src={skill.icon}
                          alt=""
                          aria-hidden="true"
                          className={`h-full w-full object-contain transition-transform duration-200 group-hover:scale-105 ${
                            skill.invertOnDark ? 'dark:invert' : ''
                          }`}
                          loading="lazy"
                        />
                      </span>
                    )}
                    <span className="font-medium tracking-wide">
                      {skill.name}
                    </span>
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer Meta */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 text-[10px] uppercase tracking-[0.18em] text-[var(--subtle)]">
          <span>Web Development · Databases · Cloud · Enterprise Platforms</span>
          <span>{skillGroups.length} Categories</span>
        </div>
      </div>
    </motion.section>
  );
});
