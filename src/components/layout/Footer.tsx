import { ArrowUp, Code2, Mail, MapPin } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../../data/portfolio';
import { GitHubIcon, LinkedInIcon } from '../ui/SocialIcons';

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="relative border-t border-slate-800/70 bg-[#040712]">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          {/* Brand summary */}
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('home');
              }}
              className="inline-flex items-center gap-2.5 text-white"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/25">
                <Code2 className="h-5 w-5 text-white" />
              </span>
              <span className="font-display text-lg font-bold tracking-tight">
                {PERSONAL_INFO.name}
                <span className="text-indigo-400">.</span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {PERSONAL_INFO.headline} &middot; B.Tech Computer Science Engineering student at Invertis University.
            </p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-slate-500">
              <MapPin className="h-3.5 w-3.5 text-indigo-400" />
              {PERSONAL_INFO.location}
            </p>
          </div>

          {/* Quick links */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-medium uppercase tracking-widest text-slate-300">
              Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.id);
                    }}
                    className="text-slate-400 transition-colors hover:text-indigo-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & back to top */}
          <div className="md:col-span-3 md:text-right">
            <h3 className="font-mono text-xs font-medium uppercase tracking-widest text-slate-300">
              Connect
            </h3>
            <div className="mt-4 flex items-center gap-3 md:justify-end">
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition-all hover:border-indigo-400/50 hover:text-white"
              >
                <GitHubIcon className="h-5 w-5" />
              </a>
              {PERSONAL_INFO.linkedinUrl ? (
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition-all hover:border-indigo-400/50 hover:text-white"
                >
                  <LinkedInIcon className="h-5 w-5" />
                </a>
              ) : (
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('contact');
                  }}
                  title="Add LinkedIn profile URL in src/data/portfolio.ts"
                  aria-label="LinkedIn profile placeholder"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-dashed border-slate-700 bg-slate-900/50 text-slate-500 transition-colors hover:border-indigo-400/40 hover:text-slate-300"
                >
                  <LinkedInIcon className="h-5 w-5" />
                </a>
              )}
              <a
                href={PERSONAL_INFO.isEmailPlaceholder ? '#contact' : `mailto:${PERSONAL_INFO.email}`}
                onClick={
                  PERSONAL_INFO.isEmailPlaceholder
                    ? (e) => {
                        e.preventDefault();
                        scrollToSection('contact');
                      }
                    : undefined
                }
                aria-label="Contact email"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition-all hover:border-indigo-400/50 hover:text-white"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
            <button
              type="button"
              onClick={() => scrollToSection('home')}
              className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-indigo-300"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800/70 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; {year} {PERSONAL_INFO.name}. All rights reserved.
          </p>
          <p>Built with React, TypeScript, Tailwind CSS &amp; Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
