import { motion } from 'framer-motion';
import {
  Braces,
  Database,
  Layout,
  Layers,
  Server,
  Wrench,
} from 'lucide-react';
import { useState } from 'react';
import { SKILL_CATEGORIES } from '../../data/portfolio';
import type { SkillLevel } from '../../types/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

const categoryIconMap: Record<string, typeof Braces> = {
  programming: Braces,
  frontend: Layout,
  backend: Server,
  database: Database,
  tools: Wrench,
  other: Layers,
};

function levelStyles(level: SkillLevel) {
  if (level === 'Intermediate') {
    return {
      badge:
        'border-blue-400/35 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 text-blue-200',
      dot: 'bg-blue-400',
    };
  }
  return {
    badge: 'border-purple-400/30 bg-purple-500/12 text-purple-200',
    dot: 'bg-purple-400',
  };
}

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      className="relative scroll-mt-24 border-y border-slate-800/50 bg-[#070b1a]/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools & Technologies I've Worked With"
          subtitle="Grouped honestly by category with clear Beginner and Intermediate proficiency labels."
        />

        {/* Proficiency legend */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-300">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3.5 py-1.5">
            <span className="h-2 w-2 rounded-full bg-blue-400" />
            Intermediate — comfortable building academic &amp; personal projects
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-3.5 py-1.5">
            <span className="h-2 w-2 rounded-full bg-purple-400" />
            Beginner — foundational hands-on familiarity, actively learning
          </span>
        </div>

        {/* Category filter tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md shadow-indigo-500/25'
                : 'border border-slate-800 bg-slate-900/60 text-slate-400 hover:border-indigo-400/40 hover:text-slate-100'
            }`}
          >
            All Categories
          </button>
          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md shadow-indigo-500/25'
                  : 'border border-slate-800 bg-slate-900/60 text-slate-400 hover:border-indigo-400/40 hover:text-slate-100'
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>

        {/* Skill cards grid */}
        <motion.div
          layout
          className={`mt-10 grid gap-6 ${
            visibleCategories.length === 1
              ? 'mx-auto max-w-2xl grid-cols-1'
              : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleCategories.map((category, idx) => {
            const Icon = categoryIconMap[category.id] ?? Braces;
            return (
              <motion.article
                layout
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="glass-panel glass-panel-hover flex flex-col rounded-2xl p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-indigo-300 ring-1 ring-indigo-400/25">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{category.title}</h3>
                  </div>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {category.description}
                </p>

                <ul className="mt-5 flex flex-1 flex-col gap-2.5">
                  {category.skills.map((skill) => {
                    const styles = levelStyles(skill.level);
                    return (
                      <li
                        key={`${category.id}-${skill.name}`}
                        className="flex items-center justify-between gap-3 rounded-xl border border-slate-800/80 bg-[#070b1a]/75 px-3.5 py-2.5 transition-colors hover:border-indigo-400/30"
                      >
                        <span className="text-sm font-medium text-slate-100">{skill.name}</span>
                        <span
                          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${styles.badge}`}
                        >
                          <span className={`h-1.5 w-1.5 rounded-full ${styles.dot}`} />
                          {skill.level}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </motion.article>
            );
          })}
        </motion.div>

        <p className="mt-8 text-center text-xs text-slate-500">
          Skill levels reflect current academic and project familiarity and can be updated anytime in{' '}
          <code className="rounded bg-slate-800/80 px-1.5 py-0.5 font-mono text-[11px] text-slate-300">
            src/data/portfolio.ts
          </code>
          .
        </p>
      </div>
    </section>
  );
}
