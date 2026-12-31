import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, GraduationCap, Mail, MapPin, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolio';
import { GitHubIcon, LinkedInIcon } from '../ui/SocialIcons';

export function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28"
    >
      {/* Animated ambient gradient background */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="bg-subtle-grid absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,black_30%,transparent_100%)]" />
        <div className="animate-float-slow absolute -top-28 -left-24 h-[28rem] w-[28rem] rounded-full bg-blue-600/22 blur-[110px]" />
        <div className="animate-float-reverse absolute top-16 -right-24 h-[30rem] w-[30rem] rounded-full bg-purple-600/22 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-[20rem] w-[28rem] rounded-full bg-indigo-500/15 blur-[100px]" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left copy */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium text-indigo-200 backdrop-blur-md sm:text-sm"
          >
            <Sparkles className="h-3.5 w-3.5 text-purple-300" />
            <span>{PERSONAL_INFO.greeting}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Aspiring{' '}
            <span className="text-gradient">Java Full Stack</span>{' '}
            Developer
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            {PERSONAL_INFO.intro}
          </motion.p>

          {/* Meta badges */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-400"
          >
            <span className="inline-flex items-center gap-1.5">
              <GraduationCap className="h-4 w-4 text-blue-400" />
              Invertis University &middot; 2023–2027
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-purple-400" />
              {PERSONAL_INFO.location}
            </span>
          </motion.div>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all duration-200 hover:brightness-110 hover:shadow-indigo-500/40 active:scale-[0.98]"
            >
              View My Projects
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/60 px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all duration-200 hover:border-indigo-400/50 hover:bg-slate-800/80 active:scale-[0.98]"
            >
              <Mail className="h-4 w-4 text-indigo-300" />
              Contact Me
            </button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.42 }}
            className="mt-8 flex items-center gap-3"
          >
            <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Find me on
            </span>
            <span className="h-px w-6 bg-slate-700/80" />
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Shubhi Pal on GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-400/50 hover:text-white hover:shadow-lg hover:shadow-indigo-500/15"
            >
              <GitHubIcon className="h-5 w-5" />
            </a>
            {PERSONAL_INFO.linkedinUrl ? (
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Shubhi Pal on LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-400/50 hover:text-white hover:shadow-lg hover:shadow-indigo-500/15"
              >
                <LinkedInIcon className="h-5 w-5" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => scrollTo('contact')}
                title="Add your LinkedIn profile URL in src/data/portfolio.ts"
                aria-label="LinkedIn URL placeholder"
                className="flex h-10 items-center gap-2 rounded-xl border border-dashed border-slate-700 bg-slate-900/40 px-3 text-xs text-slate-400 transition-colors hover:border-indigo-400/40 hover:text-slate-200"
              >
                <LinkedInIcon className="h-4 w-4 text-slate-400" />
                <span>Add LinkedIn</span>
              </button>
            )}
          </motion.div>
        </div>

        {/* Right developer profile card (code-inspired, zero fake stats) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div
              className="pointer-events-none absolute -inset-1 rounded-3xl bg-gradient-to-br from-blue-500/30 via-indigo-500/20 to-purple-500/30 blur-xl"
              aria-hidden="true"
            />
            <div className="glass-panel relative overflow-hidden rounded-2xl shadow-2xl shadow-black/50">
              {/* Window chrome */}
              <div className="flex items-center justify-between border-b border-slate-800/80 bg-[#0b1126]/80 px-4 py-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                </div>
                <span className="font-mono text-[11px] text-slate-400">DeveloperProfile.java</span>
                <span className="w-8" />
              </div>

              {/* Code body */}
              <div className="p-5 font-mono text-xs leading-6 sm:p-6 sm:text-[13px] sm:leading-7">
                <p className="text-slate-500">
                  <span className="text-purple-400">public class</span>{' '}
                  <span className="text-blue-300">DeveloperProfile</span> {'{'}
                </p>
                <div className="pl-4 sm:pl-5">
                  <p>
                    <span className="text-indigo-300">String</span> name ={' '}
                    <span className="text-emerald-300">&quot;Shubhi Pal&quot;</span>;
                  </p>
                  <p>
                    <span className="text-indigo-300">String</span> degree ={' '}
                    <span className="text-emerald-300">&quot;B.Tech CSE&quot;</span>;
                  </p>
                  <p>
                    <span className="text-indigo-300">String</span> university ={' '}
                    <span className="text-emerald-300">&quot;Invertis University&quot;</span>;
                  </p>
                  <p>
                    <span className="text-indigo-300">int</span> graduationYear ={' '}
                    <span className="text-amber-300">2027</span>;
                  </p>
                  <p>
                    <span className="text-indigo-300">String</span> goal ={' '}
                    <span className="text-emerald-300">&quot;Java Full Stack&quot;</span>;
                  </p>
                  <p className="mt-2 text-slate-500">// Core focus stack</p>
                  <p>
                    <span className="text-indigo-300">String[]</span> focus = {'{'}
                  </p>
                  <p className="pl-4 text-emerald-300">
                    &quot;Java&quot;, &quot;Spring Boot&quot;,
                  </p>
                  <p className="pl-4 text-emerald-300">
                    &quot;React&quot;, &quot;MySQL&quot;, &quot;Python&quot;
                  </p>
                  <p>{'};'}</p>
                </div>
                <p className="text-slate-500">{'}'}</p>
              </div>

              {/* Footer ribbon */}
              <div className="flex items-center justify-between border-t border-slate-800/80 bg-[#080d1e]/90 px-5 py-3 text-[11px] font-mono text-slate-400">
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Open to learning &amp; internships
                </span>
                <span className="text-indigo-300">UTF-8</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Subtle scroll indicator */}
      <motion.button
        type="button"
        onClick={() => scrollTo('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-xs text-slate-400 transition-colors hover:text-indigo-300 md:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.button>
    </section>
  );
}
