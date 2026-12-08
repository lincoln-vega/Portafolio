// Zona -250 m (Crepuscular): Experiencia laboral y formación académica con revelación al scroll
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';
import { EXPERIENCES, PROFILE } from '../data/portfolio';

export function ExperienceZone() {
  return (
    <section id="experiencia" className="py-24 px-4 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="mb-10"
        >
          <p className="font-mono text-xs text-cyan-300 tracking-wider uppercase mb-2">
            -250 m · ZONA CREPUSCULAR
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-50">
            Experiencia en producción &amp; formación
          </h2>
          <p className="text-slate-400 mt-2 max-w-2xl">
            Entornos comerciales reales bajo concurrencia y coordinación técnica de equipos.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {EXPERIENCES.map((exp, idx) => (
            <motion.article
              key={exp.company}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ type: 'spring', stiffness: 100, damping: 18, delay: idx * 0.1 }}
              className="abyss-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-cyan-400/10 border border-cyan-400/25 text-cyan-300">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-slate-100">
                        {exp.company}
                      </h3>
                      <p className="text-sm text-cyan-300 font-medium">{exp.role}</p>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] text-slate-400 shrink-0">
                    {exp.period}
                  </span>
                </div>

                <p className="font-mono text-xs text-emerald-300 mb-3">
                  // {exp.highlight}
                </p>

                <ul className="space-y-2.5 text-sm text-slate-300 leading-relaxed">
                  {exp.bullets.map((b) => (
                    <li key={b} className="flex gap-2.5">
                      <span className="text-cyan-400 mt-1 shrink-0">›</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap gap-2">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[11px] text-slate-300 bg-slate-900/80 border border-slate-700/70 px-2.5 py-1 rounded-lg"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Formación Académica */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="mt-6 grid sm:grid-cols-2 gap-4"
        >
          {PROFILE.education.map((edu) => (
            <div
              key={edu.institution}
              className="abyss-card rounded-2xl p-5 flex items-start gap-3.5"
            >
              <div className="p-2 rounded-xl bg-emerald-400/10 border border-emerald-400/25 text-emerald-300 shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-slate-100">
                  {edu.institution}
                </h3>
                <p className="text-sm text-slate-200">{edu.degree}</p>
                <p className="font-mono text-xs text-slate-400 mt-1">{edu.detail}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
