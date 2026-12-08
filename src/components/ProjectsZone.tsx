// Zona -1,200 m (Batipelágica): Casos de estudio con ventanas modales animadas via layoutId
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Layers, X } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolio';

export function ProjectsZone() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  return (
    <section id="proyectos" className="py-24 px-4 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="mb-10"
        >
          <p className="font-mono text-xs text-cyan-300 tracking-wider uppercase mb-2">
            -1,200 m · ZONA BATIPELÁGICA
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-50">
            Proyectos destacados
          </h2>
          <p className="text-slate-400 mt-2 max-w-2xl">
            Haz clic en cualquier ventana para inspeccionar la arquitectura, decisiones técnicas y enlaces.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {PROJECTS.map((project, idx) => (
            <motion.button
              key={project.id}
              type="button"
              layoutId={`project-card-${project.id}`}
              onClick={() => setSelected(project)}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 120, damping: 18, delay: idx * 0.08 }}
              className="abyss-card rounded-2xl p-6 text-left flex flex-col justify-between cursor-pointer group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`font-mono text-[10px] px-2.5 py-1 rounded-full border ${
                      project.accent === 'emerald'
                        ? 'text-emerald-300 bg-emerald-950/50 border-emerald-400/25'
                        : 'text-cyan-300 bg-cyan-950/50 border-cyan-400/25'
                    }`}
                  >
                    {project.depthTag}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-300 transition-colors shrink-0" />
                </div>

                <h3 className="font-display text-xl font-bold text-slate-100 group-hover:text-cyan-200 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-300 mt-2.5 leading-relaxed">
                  {project.tagline}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/80">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {project.stack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] text-slate-300 bg-slate-900/90 border border-slate-700/70 px-2 py-0.5 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300">
                  <Layers className="w-3.5 h-3.5" /> Abrir ventana de arquitectura
                </span>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Ventana modal animada con shared layoutId */}
        <AnimatePresence>
          {selected && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
            >
              <motion.div
                layoutId={`project-card-${selected.id}`}
                onClick={(e) => e.stopPropagation()}
                className="abyss-card rounded-3xl max-w-2xl w-full p-6 sm:p-8 border-cyan-400/40 relative max-h-[88vh] overflow-y-auto"
              >
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Cerrar ventana"
                  className="absolute top-5 right-5 p-2 rounded-xl bg-slate-900/90 border border-slate-700 text-slate-300 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>

                <span className="font-mono text-xs text-cyan-300">{selected.depthTag}</span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-50 mt-2 pr-10">
                  {selected.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
                  {selected.summary}
                </p>

                <div className="mt-6">
                  <h4 className="font-mono text-xs text-emerald-300 uppercase tracking-wider mb-3">
                    Arquitectura &amp; Decisiones Clave
                  </h4>
                  <ul className="space-y-2.5 text-sm text-slate-200 leading-relaxed">
                    {selected.architecture.map((point) => (
                      <li key={point} className="flex gap-2.5">
                        <span className="text-cyan-400 mt-0.5 shrink-0">◆</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {selected.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs text-cyan-200 bg-cyan-950/60 border border-cyan-400/25 px-2.5 py-1 rounded-lg"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-7 pt-5 border-t border-slate-800 flex flex-wrap gap-3">
                  <a
                    href={selected.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-colors"
                  >
                    Repositorio Principal <ExternalLink className="w-4 h-4" />
                  </a>
                  {selected.secondaryRepoUrl && (
                    <a
                      href={selected.secondaryRepoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-slate-700 hover:border-cyan-400/50 text-slate-100 text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-colors"
                    >
                      Repo {selected.secondaryRepoLabel ?? 'Secundario'} <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  {selected.demoUrl && (
                    <a
                      href={selected.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-emerald-400/40 text-emerald-300 hover:bg-emerald-950/50 text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-colors"
                    >
                      Demo en Vivo <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
