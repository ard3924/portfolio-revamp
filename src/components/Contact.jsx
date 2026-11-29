import React, { memo, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, MapPin, ExternalLink, Copy, Check, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data/portfolioData.js';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 55, damping: 22 },
  },
};

export const Contact = memo(() => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const contactChannels = [
    {
      label: 'Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      icon: Mail,
      isExternal: false,
    },
    {
      label: 'GitHub',
      value: 'github.com/ard3924',
      href: personalInfo.github,
      icon: Github,
      isExternal: true,
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/-aravind-r',
      href: personalInfo.linkedin,
      icon: Linkedin,
      isExternal: true,
    },
  ];

  return (
    <section id="contact" className="bg-[var(--surface)] py-[var(--section-space)]">
      <div className="container">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="border-t border-[var(--border)] pt-14 md:pt-20"
        >
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">
            07 / Contact
          </p>

          <div className="grid gap-14 lg:grid-cols-[1.3fr_0.7fr]">
            {/* Main Heading & Intro */}
            <div>
              <h2 className="mb-8 text-5xl font-semibold leading-[0.95] tracking-[-0.06em] md:text-8xl">
                Get in touch.
                <br />
                <span className="text-[var(--accent)]">Let&apos;s connect.</span>
              </h2>

              <p className="max-w-xl text-base sm:text-lg leading-8 text-[var(--muted)]">
                Feel free to reach out via email, LinkedIn, or GitHub to discuss software engineering, full-stack web projects, or shared technical interests.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${personalInfo.email}`}
                  style={{ color: '#000000' }}
                  className="group inline-flex items-center gap-2 border border-[var(--accent)] bg-[var(--accent)] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] transition-colors hover:bg-transparent hover:text-[var(--foreground)]"
                >
                  <span>Send Email</span>
                  <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface-raised)] px-6 py-4 text-xs font-medium uppercase tracking-[0.16em] text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
                >
                  {copied ? (
                    <>
                      <Check size={15} className="text-[var(--accent)]" />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={15} />
                      <span>Copy Email Address</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Channels & Location */}
            <div className="flex flex-col justify-between">
              <div className="border-t border-[var(--border)]">
                {contactChannels.map(channel => {
                  const Icon = channel.icon;
                  return (
                    <a
                      key={channel.label}
                      href={channel.href}
                      target={channel.isExternal ? '_blank' : undefined}
                      rel={channel.isExternal ? 'noopener noreferrer' : undefined}
                      className="group flex items-center justify-between gap-4 border-b border-[var(--border)] py-6 transition-colors hover:bg-[var(--surface-raised)]/40 hover:text-[var(--accent)]"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="flex h-10 w-10 items-center justify-center border border-[var(--border)] bg-[var(--surface-raised)] text-[var(--muted)] group-hover:border-[var(--accent)] group-hover:text-[var(--accent)] transition-colors">
                          <Icon size={17} />
                        </span>
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--subtle)]">
                            {channel.label}
                          </p>
                          <p className="text-sm font-medium text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
                            {channel.value}
                          </p>
                        </div>
                      </div>

                      <ExternalLink
                        size={15}
                        className="text-[var(--muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--accent)]"
                      />
                    </a>
                  );
                })}
              </div>

              {/* Location Stamp */}
              <div className="mt-10 flex items-center justify-between border-t border-[var(--border)] pt-6 text-xs text-[var(--muted)]">
                <div className="flex items-center gap-2">
                  <MapPin size={15} className="text-[var(--accent)]" />
                  <span>{personalInfo.location}</span>
                </div>
                <span className="uppercase tracking-widest text-[10px] text-[var(--subtle)]">
                  IST (UTC +5:30)
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
});
