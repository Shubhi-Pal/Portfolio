import { motion } from 'framer-motion';
import { Code2, Compass, GraduationCap, Layers, MapPin, Target } from 'lucide-react';
import { ABOUT_PARAGRAPHS, CAREER_INTERESTS, PERSONAL_INFO } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

const interestIcons = [Code2, Layers, Compass];

export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Building Foundations for Full Stack Software"
          subtitle="A Computer Science Engineering student passionate about Java, backend systems, and practical application development."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Narrative card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="space-y-4 text-base leading-relaxed text-slate-300">
              {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 grid gap-4 border-t border-slate-800/80 pt-6 sm:grid-cols-3">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
                  <GraduationCap className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    Education
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-slate-100">
                    B.Tech CSE (2027)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-300">
                  <Target className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    Career Goal
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-slate-100">
                    Java / Full Stack
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-500/15 text-purple-300">
                  <MapPin className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    Location
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-slate-100">
                    Bareilly, UP, India
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Career interests cards */}
          <div className="space-y-4 lg:col-span-5">
            {CAREER_INTERESTS.map((item, index) => {
              const Icon = interestIcons[index % interestIcons.length];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="glass-panel glass-panel-hover rounded-2xl p-5"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-indigo-300 ring-1 ring-indigo-400/20">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-white">{item.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="px-1 text-xs text-slate-500"
            >
              Currently pursuing B.Tech at {PERSONAL_INFO.location.split(',')[0]}&apos;s Invertis University.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
