import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { Github, Linkedin, ExternalLink, Download, Mail, ArrowUpRight } from 'lucide-react';
import { personalInfo, heroStats } from '../data/portfolioData.js';

export const Hero = memo(() => {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-[var(--background)] pt-32 pb-20"
    >
      <div className="container">
        {/* Editorial Status Ribbon */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-14 flex flex-wrap items-center gap-x-8 gap-y-3 text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]"
        >
          <span className="flex items-center gap-2.5 font-medium text-[var(--foreground)]">
            <span className="inline-block h-2 w-2 rounded-full bg-[var(--accent)]" />
            {personalInfo.title}
          </span>
          <span className="border-l border-[var(--border)] pl-6">
            {personalInfo.company}
          </span>
          <span className="hidden sm:inline-block border-l border-[var(--border)] pl-6">
            {personalInfo.location}
          </span>
        </motion.div>

        <div className="grid items-center gap-14 lg:grid-cols-[1.35fr_0.65fr] lg:gap-20">
          {/* Main Statement */}
          <div className="order-2 lg:order-1">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent)]"
            >
              {personalInfo.name} · Developer Portfolio
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="mb-6 inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-mono text-[var(--muted)]"
            >
              <span className="text-[var(--accent)] font-bold">&gt;</span>
              <TypeAnimation
                sequence={[
                  'Associate Software Engineer at EY GDS',
                  2200,
                  'Full-Stack Web Developer (MERN)',
                  2200,
                  'Computer Science Graduate',
                  2200,
                  'Cloud & Applied AI Projects',
                  2200,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="text-[var(--foreground)]"
              />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="max-w-4xl text-[clamp(3rem,7vw,6.4rem)] font-semibold leading-[0.98] tracking-[-0.065em] text-[var(--foreground)]"
            >
              Building web apps.
              <br />
              <span className="text-[var(--muted)]">Supporting enterprise APIs.</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="mt-10 max-w-2xl border-t border-[var(--border)] pt-8"
            >
              <p className="text-base sm:text-lg leading-8 text-[var(--muted)]">
                I am <strong className="font-semibold text-[var(--foreground)]">Aravind R</strong>, a Computer Science graduate working as an <strong className="font-semibold text-[var(--foreground)]">Associate Software Engineer at EY GDS</strong> in Trivandrum. My work centres on API operations and support for client-owned enterprise APIs, alongside personal and academic projects built with the MERN stack, cloud technologies, and applied AI.
              </p>

              {/* Action Buttons */}
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  style={{ color: '#000000' }}
                  className="group inline-flex items-center gap-2 border border-[var(--accent)] bg-[var(--accent)] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors hover:bg-transparent hover:text-[var(--foreground)]"
                >
                  View Projects
                  <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={personalInfo.resumeUrl}
                  download
                  className="group inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface)] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
                >
                  <Download size={14} className="text-[var(--accent)]" />
                  Download CV
                </a>
              </div>

              {/* Verified Social Channels */}
              <div className="mt-10 flex flex-wrap items-center gap-6 text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[var(--accent)]"
                >
                  <Github size={15} />
                  GitHub
                  <ExternalLink size={11} />
                </a>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[var(--accent)]"
                >
                  <Linkedin size={15} />
                  LinkedIn
                  <ExternalLink size={11} />
                </a>

                <a
                  href={`mailto:${personalInfo.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[var(--accent)]"
                >
                  <Mail size={15} />
                  {personalInfo.email}
                </a>
              </div>
            </motion.div>
          </div>

          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <div className="relative mx-auto max-w-[360px] lg:ml-auto">
              <div className="group relative aspect-[4/5] overflow-hidden border border-[var(--border)] bg-[var(--surface)] p-2">
                <div className="h-full w-full overflow-hidden bg-[var(--background)]">
                  <img
                    src="/IMG_0809 (1).jpg"
                    alt={`Portrait of ${personalInfo.name}`}
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              {/* Swiss Metadata Caption */}
              <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3 text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">
                <span className="font-medium text-[var(--foreground)]">{personalInfo.name}</span>
                <span>Trivandrum, India</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Summary Metadata Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mt-20 grid grid-cols-2 gap-4 border-t border-[var(--border)] pt-8 md:grid-cols-4"
        >
          {heroStats.map(stat => (
            <div key={stat.label} className="border-l border-[var(--border)] pl-5">
              <p className="text-xl font-semibold tracking-tight text-[var(--foreground)] md:text-2xl">
                {stat.value}
              </p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
});
