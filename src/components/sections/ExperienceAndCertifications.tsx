import { motion } from 'framer-motion';
import { Award, Briefcase, ExternalLink, Sparkles } from 'lucide-react';
import { CERTIFICATIONS } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

export function ExperienceAndCertifications() {
  return (
    <section id="certifications" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience & Certifications"
          title="Certifications & Practical Learning"
          subtitle="Verified credentials alongside an open space for future internships and hands-on industry experience."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Internships & Practical Experience (Honest — zero fabricated employment) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="glass-panel flex h-full flex-col rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-indigo-500/20 text-blue-300 ring-1 ring-blue-400/25">
                  <Briefcase className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    Internships &amp; Practical Experience
                  </h3>
                  <p className="text-xs text-slate-400">Open to Opportunities</p>
                </div>
              </div>

              <div className="mt-6 flex-1 rounded-xl border border-dashed border-indigo-400/30 bg-[#070b1a]/70 p-5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 text-[11px] font-medium text-indigo-200">
                  <Sparkles className="h-3 w-3 text-purple-300" />
                  Actively Preparing
                </span>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  I am currently a student focused on building real-world projects and strengthening my Java and Full Stack skills. No prior employment history is listed here.
                </p>
                <p className="mt-3 text-xs leading-relaxed text-slate-400">
                  This space is reserved for upcoming software development internships, industrial training, and practical project experience.
                </p>
              </div>

              <a
                href="#contact"
                className="mt-6 inline-flex items-center justify-center rounded-xl border border-indigo-400/35 bg-indigo-500/10 px-4 py-2.5 text-sm font-semibold text-indigo-200 transition-colors hover:border-indigo-400/60 hover:bg-indigo-500/20 hover:text-white"
              >
                Connect About Internships
              </a>
            </div>
          </motion.div>

          {/* Certifications */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 text-purple-300 ring-1 ring-purple-400/25">
                <Award className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-bold text-white">Certifications</h3>
            </div>

            <div className="space-y-4">
              {CERTIFICATIONS.map((cert, idx) => (
                <motion.article
                  key={cert.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="glass-panel glass-panel-hover rounded-2xl p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="max-w-lg">
                      <span className="inline-block rounded-md border border-purple-400/25 bg-purple-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-purple-200">
                        {cert.issuer}
                      </span>
                      <h4 className="mt-2.5 text-lg font-semibold text-white">
                        {cert.title}
                      </h4>
                      <p className="mt-1 text-sm text-slate-400">
                        Focus area: {cert.focus}
                      </p>
                    </div>

                    {cert.credentialUrl ? (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-400/35 bg-indigo-500/10 px-3 py-1.5 text-xs font-medium text-indigo-200 transition-colors hover:bg-indigo-500/20 hover:text-white"
                      >
                        Verify
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="rounded-lg border border-dashed border-slate-600 px-2.5 py-1 font-mono text-[11px] text-slate-400">
                        {cert.dateLabel ?? '[Add date]'}
                      </span>
                    )}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
