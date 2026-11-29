import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, MapPin, CheckCircle } from 'lucide-react';
import { experience } from '../data/portfolioData.js';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 55, damping: 22 },
  },
};

export const Experience = memo(() => {
  return (
    <section id="experience" className="bg-[var(--surface)] py-[var(--section-space)]">
      <div className="container">
        {/* Section Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mb-16"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
            03 / Professional Experience
          </p>

          <div className="grid gap-6 md:grid-cols-[1fr_1.2fr] md:items-end">
            <h2 className="max-w-xl text-4xl font-medium leading-[1.02] tracking-[-0.05em] md:text-6xl">
              API operations &amp;
              <br />
              operational support.
            </h2>

            <p className="max-w-md text-sm leading-7 text-[var(--muted)] md:justify-self-end">
              Supporting client-owned enterprise APIs across client tenants and environments through health checks, log analysis, and incident triage.
            </p>
          </div>
        </motion.div>

        {/* Experience Timeline */}
        <div className="border-t border-[var(--border)]">
          {experience.map(item => (
            <motion.article
              key={item.company}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid gap-10 border-b border-[var(--border)] py-12 md:grid-cols-[0.75fr_1.25fr]"
            >
              {/* Left Column: Organization & Period */}
              <div>
                <p className="mb-3 text-xs font-semibold tracking-widest text-[var(--accent)] uppercase">
                  {item.period}
                </p>

                <h3 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] md:text-3xl">
                  {item.company}
                </h3>

                <div className="mt-3 flex items-center gap-2 text-xs uppercase tracking-wider text-[var(--muted)]">
                  <MapPin size={14} className="text-[var(--accent)] shrink-0" />
                  {item.location}
                </div>

                <div className="mt-6 inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface-raised)] px-3 py-1.5 text-xs text-[var(--muted)]">
                  <Briefcase size={14} className="text-[var(--accent)]" />
                  <span>Full-Time Role</span>
                </div>
              </div>

              {/* Right Column: Role, Responsibilities & Platforms */}
              <div>
                <div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border)] pb-6">
                  <div>
                    <h4 className="text-xl font-semibold tracking-tight text-[var(--foreground)] md:text-2xl">
                      {item.role}
                    </h4>
                    <p className="mt-1.5 text-sm font-medium text-[var(--accent)]">
                      {item.heading}
                    </p>
                  </div>
                </div>

                <p className="mb-8 text-sm sm:text-base leading-7 text-[var(--muted)]">
                  {item.summary}
                </p>

                {/* Platform Responsibilities */}
                <div className="mb-8 space-y-6">
                  {item.toolGroups.map(group => (
                    <div
                      key={group.name}
                      className="border border-[var(--border)] bg-[var(--background)]/50 p-5 sm:p-6"
                    >
                      <h5 className="mb-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--foreground)]">
                        {group.name}
                      </h5>
                      <ul className="space-y-2.5">
                        {group.items.map(point => (
                          <li
                            key={point}
                            className="flex items-start gap-3 text-xs sm:text-sm leading-6 text-[var(--muted)]"
                          >
                            <CheckCircle size={15} className="mt-1 shrink-0 text-[var(--accent)]" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Technical Area Pills */}
                <div className="flex flex-wrap gap-2 border-t border-[var(--border)] pt-6">
                  {item.areas.map(area => (
                    <span
                      key={area}
                      className="border border-[var(--border)] bg-[var(--surface-raised)] px-3 py-1.5 text-xs text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--foreground)]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
});
