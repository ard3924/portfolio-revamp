import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { Download, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { personalInfo, aboutHighlights } from '../data/portfolioData.js';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 55, damping: 22 },
  },
};

export const About = memo(() => {
  return (
    <motion.section
      id="about"
      className="bg-[var(--surface)] py-[var(--section-space)]"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
    >
      <div className="container">
        {/* Section Header */}
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6 border-b border-[var(--border)] pb-7">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.22em] text-[var(--accent)] font-semibold">
              01 / About Me
            </p>
            <h2 className="text-4xl font-semibold tracking-[-0.06em] text-[var(--foreground)] md:text-6xl">
              Background &amp; focus.
            </h2>
          </div>

          <span className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
            Full-Stack Web · Cloud · Applied AI
          </span>
        </div>

        <div className="grid gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-24">
          {/* Narrative Column */}
          <motion.div variants={fadeInUp} className="flex flex-col items-start">
            <p className="text-2xl leading-[1.5] tracking-[-0.03em] text-[var(--foreground)] md:text-3xl font-medium">
              Computer Science graduate building full-stack applications and learning in enterprise API operations.
            </p>

            <p className="mt-8 max-w-xl text-base leading-8 text-[var(--muted)]">
              I am based in <strong className="font-semibold text-[var(--foreground)]">Trivandrum, Kerala, India</strong>, and have been working as an Associate Software Engineer at <strong className="font-semibold text-[var(--foreground)]">EY Global Delivery Services (GDS)</strong> since February 2026. My role sits in an API operations and support environment working across different client tenants and environments.
            </p>

            <p className="mt-5 max-w-xl text-base leading-8 text-[var(--muted)]">
              Outside of work and during my degree and MERN training, I have built personal and academic projects spanning e-commerce and freelance collaboration platforms, a RAG-based textbook assistant, and a voice booking assistant.
            </p>

            {/* Core Areas */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-xl border-y border-[var(--border)] py-5 text-xs text-[var(--foreground)]">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-[var(--accent)] shrink-0" />
                <span>MERN Stack Web Applications</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-[var(--accent)] shrink-0" />
                <span>Enterprise API Operations (MuleSoft)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-[var(--accent)] shrink-0" />
                <span>Log Analysis &amp; Triage (Datadog, ServiceNow)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-[var(--accent)] shrink-0" />
                <span>Applied AI &amp; ML Projects</span>
              </div>
            </div>

            <a
              href={personalInfo.resumeUrl}
              download
              className="group mt-9 inline-flex items-center gap-3 border-b-2 border-[var(--accent)] pb-2 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--foreground)] transition-colors hover:text-[var(--accent)]"
            >
              <Download size={16} className="text-[var(--accent)]" />
              Download Resume
              <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>

          {/* Pillars Column */}
          <motion.div variants={fadeInUp} className="border-t border-[var(--border)]">
            {aboutHighlights.map(item => (
              <div
                key={item.number}
                className="group grid grid-cols-[45px_1fr] gap-5 border-b border-[var(--border)] py-7 transition-colors hover:bg-[var(--surface-raised)]/40"
              >
                <span className="pt-1 text-xs tracking-widest text-[var(--accent)] font-semibold">
                  {item.number}
                </span>

                <div>
                  <h3 className="text-lg font-medium tracking-tight text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
});
