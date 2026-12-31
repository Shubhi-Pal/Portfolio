import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { PERSONAL_INFO } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';
import { GitHubIcon, LinkedInIcon } from '../ui/SocialIcons';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function Contact() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'sent' | 'placeholder-notice'>('idle');
  const [copied, setCopied] = useState(false);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) {
      nextErrors.subject = 'Please add a subject.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    if (PERSONAL_INFO.isEmailPlaceholder) {
      setStatus('placeholder-notice');
      return;
    }

    const body = `${form.message}\n\n— ${form.name}\nReply-to: ${form.email}`;
    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      form.subject
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;

    setStatus('sent');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  const handleCopyEmail = async () => {
    if (PERSONAL_INFO.isEmailPlaceholder) return;
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 border-t border-slate-800/50 bg-[#070b1a]/60 py-20 sm:py-28"
    >
      {/* Subtle glow */}
      <div
        className="pointer-events-none absolute right-0 bottom-0 h-80 w-80 rounded-full bg-purple-600/12 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-12 left-0 h-72 w-72 rounded-full bg-blue-600/12 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact Me"
          title="Let's Connect"
          subtitle="Have a question, project idea, or internship opportunity? Feel free to reach out using the form or social links below."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Contact info column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5 lg:col-span-5"
          >
            <div className="glass-panel rounded-2xl p-6 sm:p-7">
              <h3 className="text-lg font-bold text-white">Direct Contact</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Based in {PERSONAL_INFO.location}. Open to discussing Java development, full-stack projects, and student opportunities.
              </p>

              <div className="mt-6 space-y-4">
                {/* Email */}
                <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-800/90 bg-[#050814]/70 p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                        Email
                      </p>
                      <p
                        className={`truncate text-sm font-medium ${
                          PERSONAL_INFO.isEmailPlaceholder
                            ? 'text-slate-300 italic'
                            : 'text-slate-100'
                        }`}
                      >
                        {PERSONAL_INFO.email}
                      </p>
                    </div>
                  </div>

                  {!PERSONAL_INFO.isEmailPlaceholder && (
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 transition-colors hover:border-indigo-400/50 hover:text-white"
                    >
                      {copied ? (
                        <Check className="h-4 w-4 text-emerald-400" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  )}
                </div>

                {/* Location */}
                <div className="flex items-center gap-3 rounded-xl border border-slate-800/90 bg-[#050814]/70 p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-500/15 text-purple-300">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                      Location
                    </p>
                    <p className="text-sm font-medium text-slate-100">
                      {PERSONAL_INFO.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-6 border-t border-slate-800/80 pt-6">
                <p className="mb-3 font-mono text-xs font-medium uppercase tracking-widest text-slate-400">
                  Social Profiles
                </p>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  <a
                    href={PERSONAL_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-slate-800 bg-[#050814]/70 px-4 py-3 text-sm font-medium text-slate-200 transition-all hover:border-indigo-400/45 hover:text-white"
                  >
                    <GitHubIcon className="h-5 w-5 text-indigo-300" />
                    <span className="truncate">github.com/{PERSONAL_INFO.githubHandle}</span>
                  </a>

                  {PERSONAL_INFO.linkedinUrl ? (
                    <a
                      href={PERSONAL_INFO.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-xl border border-slate-800 bg-[#050814]/70 px-4 py-3 text-sm font-medium text-slate-200 transition-all hover:border-indigo-400/45 hover:text-white"
                    >
                      <LinkedInIcon className="h-5 w-5 text-blue-300" />
                      <span className="truncate">LinkedIn Profile</span>
                    </a>
                  ) : (
                    <div className="flex items-center gap-3 rounded-xl border border-dashed border-slate-600 bg-[#050814]/50 px-4 py-3 text-sm text-slate-300">
                      <LinkedInIcon className="h-5 w-5 text-slate-400" />
                      <span className="truncate italic">{PERSONAL_INFO.linkedinPlaceholder}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-2xl p-6 sm:p-8"
            >
              <h3 className="text-lg font-bold text-white">Send a Message</h3>
              <p className="mt-1.5 text-sm text-slate-400">
                All fields are validated before submission.
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-slate-700/80 bg-[#050814]/80 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/25"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-700/80 bg-[#050814]/80 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/25"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => {
                    setForm({ ...form, subject: e.target.value });
                    if (errors.subject) setErrors({ ...errors, subject: undefined });
                  }}
                  placeholder="Internship inquiry, collaboration, or hello"
                  className="w-full rounded-xl border border-slate-700/80 bg-[#050814]/80 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/25"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: undefined });
                  }}
                  placeholder="Write your message here..."
                  className="w-full resize-none rounded-xl border border-slate-700/80 bg-[#050814]/80 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/25"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                )}
              </div>

              {status === 'sent' && (
                <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3.5 text-sm text-emerald-200">
                  <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0" />
                  <span>
                    Your email client should open with this message ready to send. Thank you for reaching out!
                  </span>
                </div>
              )}

              {status === 'placeholder-notice' && (
                <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-400/30 bg-amber-500/10 p-3.5 text-sm text-amber-100">
                  <AlertCircle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-amber-300" />
                  <span>
                    Form validation passed! To enable email delivery, replace{' '}
                    <code className="rounded bg-black/30 px-1.5 py-0.5 font-mono text-xs">
                      [Add my email]
                    </code>{' '}
                    in{' '}
                    <code className="rounded bg-black/30 px-1.5 py-0.5 font-mono text-xs">
                      src/data/portfolio.ts
                    </code>{' '}
                    (or connect Formspree / EmailJS).
                  </span>
                </div>
              )}

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all duration-200 hover:brightness-110 hover:shadow-indigo-500/40 active:scale-[0.99] sm:w-auto"
              >
                <Send className="h-4 w-4" />
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
