// Zona 0 m (Superficie): Presentación inmediata, foto, métricas y CTA de inmersión
import { motion } from 'framer-motion';
import { ArrowDown, Code2, ExternalLink, Mail, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function HeroSurface() {
  return (
    <section
      id="superficie"
      className="min-h-screen flex items-center pt-28 sm:pt-36 pb-16 px-4 sm:px-8"
    >
      <div className="mx-auto max-w-6xl w-full grid lg:grid-cols-[1.2fr_0.8fr] gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          <div className="inline-flex items-center gap-2 font-mono text-xs text-emerald-300 bg-emerald-950/50 border border-emerald-400/25 px-3.5 py-1.5 rounded-full mb-6">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            0 m · SUPERFICIE — {PROFILE.status}
          </div>

          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-slate-50 leading-[1.04]">
            {PROFILE.shortName}
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-200 to-emerald-300 mt-1">
              {PROFILE.role}
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Estudiante de 7.° ciclo de Ingeniería de Sistemas en UTP (inicio de 8.° en marzo 2027)
            y formación técnica en CIBERTEC. Diseño APIs REST seguras en{' '}
            <strong className="text-slate-100">Java (Spring Boot)</strong> y{' '}
            <strong className="text-slate-100">Python (FastAPI)</strong>, arquitecturas multi-tenant
            y despliegues reales en nube.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#proyectos"
              className="inline-flex items-center gap-2 bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-semibold text-sm px-5 py-3 rounded-xl transition-transform hover:-translate-y-0.5"
            >
              Sumergirse en Proyectos
              <ArrowDown className="w-4 h-4" />
            </a>
            <a
              href="#nucleo"
              className="inline-flex items-center gap-2 abyss-card text-slate-100 font-medium text-sm px-5 py-3 rounded-xl transition-transform hover:-translate-y-0.5"
            >
              <Terminal className="w-4 h-4 text-cyan-400" />
              Ir a la Terminal Abisal
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-slate-400">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
            >
              <Code2 className="w-4 h-4" /> GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
            >
              <ExternalLink className="w-4 h-4" /> LinkedIn
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
            >
              <Mail className="w-4 h-4" /> {PROFILE.email}
            </a>
          </div>
        </motion.div>

        {/* Tarjeta de inmersión / telemetría */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, ease: 'easeOut', delay: 0.05 }}
          className="abyss-card rounded-3xl p-6 sm:p-7 relative overflow-hidden"
        >
          <div className="flex items-center gap-4 mb-6">
            <img
              src="/images/avatar.png"
              alt="Lincoln Vega Hidalgo"
              className="w-16 h-16 rounded-2xl object-cover border border-cyan-400/35"
            />
            <div>
              <p className="font-mono text-xs text-cyan-300">SONAR_PROFILE · LIMA, PE</p>
              <h2 className="font-display text-lg font-semibold text-slate-100">
                {PROFILE.name}
              </h2>
              <p className="text-xs text-slate-400">Backend · Cloud · Coordinación Técnica</p>
            </div>
          </div>

          <div className="space-y-3 font-mono text-xs">
            <div className="flex justify-between items-center py-2 border-b border-slate-800/80">
              <span className="text-slate-400">CORE_BACKEND</span>
              <span className="text-cyan-300">Spring Boot 3 · FastAPI</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-slate-800/80">
              <span className="text-slate-400">DATABASES</span>
              <span className="text-emerald-300">PostgreSQL · MySQL · SQL Server</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-slate-800/80">
              <span className="text-slate-400">CLOUD_DEPLOY</span>
              <span className="text-slate-200">Fly.io · Supabase · Vercel · 20i</span>
            </div>
            <div className="flex justify-between items-center pt-1">
              <span className="text-slate-400">PROFUNDIDAD</span>
              <span className="text-cyan-300">Haz scroll para descubrir ↓</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
