import React, { memo } from 'react';
import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react';
import { personalInfo } from '../data/portfolioData.js';

export const Footer = memo(() => {
  const socialLinks = [
    {
      name: 'GitHub',
      href: personalInfo.github,
      icon: Github,
      external: true,
    },
    {
      name: 'LinkedIn',
      href: personalInfo.linkedin,
      icon: Linkedin,
      external: true,
    },
    {
      name: 'Email',
      href: `mailto:${personalInfo.email}`,
      icon: Mail,
      external: false,
    },
  ];

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--background)] py-12 text-xs text-[var(--muted)]">
      <div className="container flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex flex-col items-center sm:items-start gap-1.5">
          <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--subtle)]">
            Built with React · Tailwind CSS · Framer Motion · Vite
          </p>
          <p className="text-xs text-[var(--muted)]">
            © {new Date().getFullYear()} <span className="font-medium text-[var(--foreground)]">{personalInfo.name}</span>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          {socialLinks.map(social => {
            const Icon = social.icon;
            return (
              <a
                key={social.name}
                href={social.href}
                target={social.external ? '_blank' : undefined}
                rel={social.external ? 'noopener noreferrer' : undefined}
                className="group flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
              >
                <Icon size={15} className="transition-transform group-hover:scale-105" />
                <span>{social.name}</span>
                {social.external && <ExternalLink size={10} className="text-[var(--subtle)] group-hover:text-[var(--accent)]" />}
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
});
