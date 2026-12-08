// Zona -6,000 m (Fosa Oceánica): Certificaciones, voluntariado y contacto directo
import { motion } from 'framer-motion';
import { Award, Code2, ExternalLink, FileDown, Mail, MessageSquare } from 'lucide-react';
import { CREDENTIALS, PROFILE } from '../data/portfolio';

export function ContactTrench() {
  return (
    <section id="contacto" className="pt-20 pb-16 px-4 sm:px-8">
      <div className="mx-auto max-w-6xl space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
        >
          <p className="font-mono text-xs text-cyan-300 tracking-wider uppercase mb-2">
            -6,000 m · FOSA OCEÁNICA
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-50">
            Certificaciones &amp; contacto directo
          </h2>
        </motion.div>

        {/* Credenciales */}
        <div className="grid sm:grid-cols-2 gap-4">
          {CREDENTIALS.map((cred) => (
            <div key={cred.title} className="abyss-card rounded-2xl p-5 flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-cyan-400/10 border border-cyan-400/25 text-cyan-300 shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-slate-100">
                    {cred.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">{cred.subtitle}</p>
                </div>
              </div>
              {cred.url && (
                <a
                  href={cred.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Verificar insignia"
                  className="text-cyan-300 hover:text-cyan-200 shrink-0"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          ))}
        </div>

        {/* Bloque CTA Final */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="abyss-card rounded-3xl p-7 sm:p-10 text-center border-cyan-400/30"
        >
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-50">
            ¿Conversamos sobre un proyecto o práctica?
          </h3>
          <p className="text-slate-300 mt-2 max-w-xl mx-auto text-sm sm:text-base">
            Respondo rápido por correo, WhatsApp o LinkedIn. Puedes descargar mi CV en PDF actualizado.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-semibold text-sm px-5 py-3 rounded-xl transition-colors"
            >
              <Mail className="w-4 h-4" /> Enviar Correo
            </a>
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-emerald-400/40 text-emerald-300 hover:bg-emerald-950/50 font-medium text-sm px-5 py-3 rounded-xl transition-colors"
            >
              <MessageSquare className="w-4 h-4" /> WhatsApp
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-slate-700 hover:border-cyan-400/50 text-slate-100 font-medium text-sm px-5 py-3 rounded-xl transition-colors"
            >
              <ExternalLink className="w-4 h-4" /> LinkedIn
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-slate-700 hover:border-cyan-400/50 text-slate-100 font-medium text-sm px-5 py-3 rounded-xl transition-colors"
            >
              <Code2 className="w-4 h-4" /> GitHub
            </a>
            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-slate-700 hover:border-cyan-400/50 text-slate-100 font-medium text-sm px-5 py-3 rounded-xl transition-colors"
            >
              <FileDown className="w-4 h-4" /> CV PDF
            </a>
          </div>
        </motion.div>

        <footer className="pt-4 text-center font-mono text-xs text-slate-500">
          Lincoln Vega Hidalgo · Lima, Perú · React + Vite + Tailwind + Framer Motion
        </footer>
      </div>
    </section>
  );
}
