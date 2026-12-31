import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

export function Education() {
  return (
    <section
      id="education"
      className="relative scroll-mt-24 border-y border-slate-800/50 bg-[#070b1a]/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic Background"
          subtitle="Building a strong theoretical and practical foundation in Computer Science Engineering."
        />

        <div className="relative mt-14">
          {/* Vertical gradient line */}
          <div
            className="absolute top-2 bottom-2 left-5 w-px bg-gradient-to-b from-blue-500 via-indigo-500 to-purple-500/30 sm:left-6"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {EDUCATION.map((item, idx) => (
              <motion.article
                key={item.degree}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="relative pl-14 sm:pl-18"
              >
                {/* Node dot */}
                <span
                  className="absolute top-6 left-2 flex h-7 w-7 items-center justify-center rounded-full border border-indigo-400/50 bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg shadow-indigo-500/30 sm:left-2.5 sm:h-8 sm:w-8"
                  aria-hidden="true"
                >
                  <GraduationCap className="h-4 w-4 text-white" />
                </span>

                <div className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-bold text-white sm:text-2xl">
                        {item.degree}
                      </h3>
                      <p className="mt-1.5 text-base font-medium text-indigo-300">
                        {item.institution}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-500/10 px-3.5 py-1 font-mono text-xs font-medium text-blue-200">
                      <Calendar className="h-3.5 w-3.5" />
                      {item.period}
                    </span>
                  </div>

                  <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-slate-400">
                    <MapPin className="h-4 w-4 text-purple-400" />
                    {item.location}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-slate-800/80 pt-5">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
