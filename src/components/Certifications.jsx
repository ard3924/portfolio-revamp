import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, CheckCircle } from 'lucide-react';
import { certifications } from '../data/portfolioData.js';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 55, damping: 22 },
  },
};

export const Certifications = memo(() => {
  return (
    <section id="certifications" className="bg-[var(--background)] py-[var(--section-space)]">
      <div className="container">
        {/* Section Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-14 flex flex-wrap items-end justify-between gap-6 border-b border-[var(--border)] pb-7"
        >
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.22em] text-[var(--accent)] font-semibold">
              06 / Certifications &amp; Badges
            </p>
            <h2 className="text-4xl font-semibold leading-[1.02] tracking-[-0.05em] md:text-6xl">
              Courses &amp; credentials.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-6 text-[var(--muted)]">
            Completed certifications, training credentials, and learning badges across cloud fundamentals, full-stack web development, Docker, and generative AI.
          </p>
        </motion.div>

        {/* Certifications List */}
        <div className="border-t border-[var(--border)]">
          {certifications.map(certification => (
            <motion.article
              key={certification.number}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="group grid gap-6 border-b border-[var(--border)] py-8 transition-colors hover:bg-[var(--surface)]/40 md:grid-cols-[70px_1fr_auto] md:items-center"
            >
              {/* Index Number */}
              <span className="text-xs font-mono text-[var(--subtle)]">
                / {certification.number}
              </span>

              {/* Logo + Details */}
              <div className="flex items-center gap-4">
                {certification.logo ? (
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[var(--border)] bg-[var(--surface)] p-2">
                    <img
                      src={certification.logo}
                      alt={certification.issuer}
                      className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[var(--border)] bg-[var(--surface)] text-[var(--accent)]">
                    <CheckCircle size={20} />
                  </div>
                )}

                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors md:text-xl">
                    {certification.name}
                  </h3>

                  <p className="mt-1 text-xs text-[var(--muted)] sm:text-sm">
                    <span className="font-medium text-[var(--foreground)]">{certification.issuer}</span>
                    <span className="mx-2 text-[var(--subtle)]">·</span>
                    <span>{certification.description}</span>
                  </p>
                </div>
              </div>

              {/* Verification Link & Year */}
              <div className="flex items-center gap-4 md:justify-end">
                {certification.year && (
                  <span className="text-xs font-mono text-[var(--subtle)]">
                    {certification.year}
                  </span>
                )}

                {certification.link ? (
                  <a
                    href={certification.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--surface-raised)] px-3 py-1.5 text-xs font-medium uppercase tracking-[0.12em] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <span>Credential</span>
                    <ExternalLink size={12} />
                  </a>
                ) : (
                  <span className="border border-[var(--border)] px-3 py-1.5 text-xs uppercase tracking-[0.12em] text-[var(--subtle)]">
                    Completed
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
});
