// Barra de navegación superior y sonar lateral con medidor de profundidad en vivo
import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { FileDown, Compass } from 'lucide-react';
import { DEPTH_ZONES, PROFILE } from '../data/portfolio';

export function DepthHud() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 22 });
  const [meters, setMeters] = useState(0);
  const [activeId, setActiveId] = useState(DEPTH_ZONES[0].id);

  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      setMeters(Math.round(v * 6000));
      if (v < 0.16) setActiveId('superficie');
      else if (v < 0.38) setActiveId('experiencia');
      else if (v < 0.68) setActiveId('proyectos');
      else if (v < 0.86) setActiveId('nucleo');
      else setActiveId('contacto');
    });
  }, [scrollYProgress]);

  return (
    <>
      {/* Barra superior flotante */}
      <header className="fixed top-0 inset-x-0 z-40 px-4 sm:px-8 pt-4">
        <nav className="mx-auto max-w-6xl abyss-card rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <a href="#superficie" className="flex items-center gap-2.5 group">
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />
            <span className="font-mono text-sm font-semibold tracking-tight text-slate-100">
              lincoln<span className="text-cyan-400">.abyss</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-6 text-xs font-medium text-slate-300">
            {DEPTH_ZONES.map((z) => (
              <a
                key={z.id}
                href={`#${z.id}`}
                className={`transition-colors hover:text-cyan-300 ${
                  activeId === z.id ? 'text-cyan-300' : 'text-slate-400'
                }`}
              >
                {z.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] text-cyan-300 bg-cyan-950/60 border border-cyan-400/25 px-2.5 py-1 rounded-full">
              <Compass className="w-3.5 h-3.5" />
              -{meters.toLocaleString('en-US')} m
            </span>
            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-semibold text-xs px-3.5 py-2 rounded-xl transition-colors"
            >
              <FileDown className="w-3.5 h-3.5" />
              CV PDF
            </a>
          </div>
        </nav>

        {/* Línea de progreso de inmersión */}
        <div className="mx-auto max-w-6xl px-4">
          <motion.div
            className="h-[2px] bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 origin-left rounded-full"
            style={{ scaleX: smoothProgress }}
          />
        </div>
      </header>

      {/* Sonar lateral de zonas en desktop */}
      <aside
        aria-label="Indicador de profundidad"
        className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col gap-3"
      >
        {DEPTH_ZONES.map((zone) => {
          const isActive = activeId === zone.id;
          return (
            <a
              key={zone.id}
              href={`#${zone.id}`}
              className="group flex items-center justify-end gap-2.5 text-right"
            >
              <span className="font-mono text-[11px] text-cyan-300 opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition-all bg-slate-950/80 px-2 py-0.5 rounded border border-cyan-400/20">
                {zone.depth} · {zone.name}
              </span>
              <span
                className={`block rounded-full transition-all ${
                  isActive
                    ? 'w-3 h-3 bg-cyan-400 shadow-[0_0_10px_#22d3ee]'
                    : 'w-2 h-2 bg-slate-600 group-hover:bg-cyan-300'
                }`}
              />
            </a>
          );
        })}
      </aside>
    </>
  );
}
