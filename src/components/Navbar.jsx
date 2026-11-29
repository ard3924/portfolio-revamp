import React, { useState, useEffect, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { useTheme } from '../context/useTheme.js';
import { personalInfo } from '../data/portfolioData.js';

export const Navbar = memo(() => {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('#hero');

  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#education', label: 'Education' },
    { href: '#certifications', label: 'Certifications' },
    { href: '#contact', label: 'Contact' },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveLink(`#${entry.target.id}`);
          }
        });
      },
      {
        rootMargin: '-40% 0px -50% 0px',
        threshold: 0,
      }
    );

    const sectionIds = [
      'hero',
      'about',
      'skills',
      'experience',
      'projects',
      'education',
      'certifications',
      'contact',
    ];

    sectionIds.forEach(id => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/92 backdrop-blur-md"
    >
      <div className="container flex h-[76px] items-center justify-between">
        <a
          href="#hero"
          onClick={e => handleLinkClick(e, '#hero')}
          className="group flex items-center gap-2 text-xl font-bold tracking-[-0.06em]"
        >
          <span>AR</span>
          <span className="inline-block h-2 w-2 rounded-full bg-[var(--accent)] transition-transform group-hover:scale-125" />
          <span className="hidden text-xs uppercase tracking-[0.2em] text-[var(--muted)] sm:inline-block">
            / {personalInfo.name}
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-7">
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={e => handleLinkClick(e, link.href)}
              className={`relative py-2 text-[11px] tracking-[0.14em] uppercase transition-colors ${
                activeLink === link.href
                  ? 'text-[var(--foreground)] font-semibold'
                  : 'text-[var(--muted)] hover:text-[var(--foreground)]'
              }`}
            >
              {link.label}
              {activeLink === link.href && (
                <motion.span
                  layoutId="activeNavIndicator"
                  className="absolute bottom-0 left-0 h-[2px] w-full bg-[var(--accent)]"
                />
              )}
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            type="button"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="flex h-10 w-10 items-center justify-center border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <a
            href={personalInfo.resumeUrl}
            download
            className="hidden sm:inline-flex items-center border border-[var(--border)] bg-[var(--surface-raised)] px-4 py-2 text-xs uppercase tracking-[0.12em] font-medium transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            CV
          </a>

          <button
            onClick={() => setIsOpen(!isOpen)}
            type="button"
            aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={isOpen}
            className="flex h-10 w-10 items-center justify-center border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] lg:hidden transition-colors hover:border-[var(--accent)]"
          >
            {isOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-[var(--border)] bg-[var(--background)] lg:hidden"
          >
            <div className="container flex flex-col py-5">
              {navLinks.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={e => handleLinkClick(e, link.href)}
                  className="flex items-center justify-between border-b border-[var(--border)] py-4 text-sm tracking-[0.08em] uppercase text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
                >
                  <span className="font-medium">{link.label}</span>
                  <span className="text-xs text-[var(--subtle)]">
                    0{index + 1}
                  </span>
                </a>
              ))}
              <div className="pt-4 flex justify-between items-center text-xs text-[var(--muted)]">
                <span>{personalInfo.location}</span>
                <a
                  href={personalInfo.resumeUrl}
                  download
                  className="text-[var(--accent)] font-semibold uppercase tracking-wider"
                >
                  Download CV →
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
});
