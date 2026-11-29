import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Award } from 'lucide-react';
import { education } from '../data/portfolioData.js';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 55, damping: 22 },
  },
};

export const Education = memo(() => {
  return (
    <section id="education" className="bg-[var(--surface)] py-[var(--section-space)]">
      <div className="container">
        {/* Section Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-14"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
            05 / Education &amp; Training
          </p>

          <div className="grid gap-6 md:grid-cols-[1fr_1.2fr] md:items-end">
            <h2 className="text-4xl font-semibold leading-[1.02] tracking-[-0.05em] md:text-6xl">
              Academic background &amp;
              <br />
              technical training.
            </h2>
            <p className="max-w-md text-sm leading-7 text-[var(--muted)] md:justify-self-end">
              Undergraduate study in Computer Science at the University of Kerala followed by hands-on MERN stack training at ICT Academy of Kerala.
            </p>
          </div>
        </motion.div>

        {/* Education Entries */}
        <div className="border-t border-[var(--border)]">
          {education.map(item => (
            <motion.article
              key={`${item.institution}-${item.degree}`}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid gap-10 border-b border-[var(--border)] py-12 md:grid-cols-[0.8fr_1.2fr]"
            >
              {/* Institution Info with Logo */}
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                  {item.period}
                </p>

                <div className="flex items-center gap-4">
                  {item.logo && (
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-[var(--border)] bg-[var(--surface-raised)] p-2">
                      <img
                        src={item.logo}
                        alt={item.institution}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  )}
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-[var(--foreground)]">
                      {item.institution}
                    </h3>
                    <span className="text-xs uppercase tracking-wider text-[var(--muted)]">
                      {item.location}
                    </span>
                  </div>
                </div>

                {item.type && (
                  <div className="mt-6 flex items-center gap-2 text-xs text-[var(--muted)]">
                    <Award size={15} className="text-[var(--accent)]" />
                    <span>{item.type}</span>
                  </div>
                )}
              </div>

              {/* Degree & Coursework */}
              <div>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
                  <h4 className="text-2xl font-semibold text-[var(--foreground)] md:text-3xl">
                    {item.degree}
                  </h4>
                  <GraduationCap size={24} className="text-[var(--accent)] shrink-0" />
                </div>

                <p className="mb-6 text-sm leading-7 text-[var(--muted)]">
                  {item.description}
                </p>

                {item.coursework?.length > 0 && (
                  <div>
                    <p className="mb-3 flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[var(--subtle)] font-medium">
                      <BookOpen size={13} className="text-[var(--accent)]" />
                      Key Areas Covered
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {item.coursework.map(course => (
                        <div
                          key={course}
                          className="flex items-center gap-2 border border-[var(--border)] bg-[var(--surface-raised)] px-3 py-2 text-[var(--muted)]"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                          <span>{course}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
});
