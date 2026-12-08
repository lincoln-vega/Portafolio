// Zona -3,800 m (Abisal): Stack en capas y terminal interactiva con comandos reales
import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';
import { PROFILE, STACK_GROUPS } from '../data/portfolio';

interface TermLine {
  cmd?: string;
  out: string[];
}

const COMMANDS: Record<string, string[]> = {
  help: [
    'Comandos disponibles:',
    '  whoami    → Perfil profesional y estudios',
    '  stack     → Tecnologías principales por capa',
    '  projects  → Resumen de los 3 casos de estudio',
    '  contact   → Canales directos y CV',
    '  clear     → Limpiar terminal',
  ],
  whoami: [
    `${PROFILE.name} — ${PROFILE.role}`,
    'UTP: Culminando 7.° ciclo Ing. de Sistemas (8.° en marzo 2027) | CIBERTEC',
    'Enfoque: APIs REST seguras, arquitectura multi-tenant, nube y liderazgo técnico.',
  ],
  stack: [
    'Backend : Java 17 (Spring Boot 3, JWT) | Python (FastAPI, pytest) | PHP | Node.js',
    'Datos   : PostgreSQL | MySQL | SQL Server | Supabase (Auth, Storage, RLS)',
    'Frontend: React 19 | TypeScript | Tailwind CSS | Framer Motion',
    'Cloud   : Docker | Fly.io | Vercel | Hosting 20i | Linux | Git PRs',
  ],
  projects: [
    '[01] Academia Preuniversitaria Virtual → FastAPI + React + Supabase + Fly.io',
    '[02] Yaku Sabor                         → Java 17 + Spring Boot 3 + JWT + Docker',
    '[03] Gestión Modular Multi-Tenant       → FastAPI + PostgreSQL + COLA_SYNC',
  ],
  contact: [
    `Email   : ${PROFILE.email}`,
    `WhatsApp: ${PROFILE.phone}`,
    `GitHub  : ${PROFILE.githubUrl}`,
  ],
};

export function AbyssCoreZone() {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<TermLine[]>([
    { cmd: 'whoami', out: COMMANDS.whoami },
    { out: ['Escribe "help" o pulsa un comando rápido abajo ↓'] },
  ]);

  const runCommand = (raw: string) => {
    const clean = raw.trim().toLowerCase();
    if (!clean) return;
    if (clean === 'clear') {
      setHistory([]);
      return;
    }
    const response = COMMANDS[clean] ?? [
      `Comando no reconocido: "${clean}". Prueba con "help".`,
    ];
    setHistory((prev) => [...prev, { cmd: clean, out: response }]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <section id="nucleo" className="py-24 px-4 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="mb-10"
        >
          <p className="font-mono text-xs text-emerald-300 tracking-wider uppercase mb-2">
            -3,800 m · ZONA ABISAL
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-50">
            Núcleo técnico &amp; terminal interactiva
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-6 items-start">
          {/* Capas del Stack */}
          <div className="grid sm:grid-cols-2 gap-4">
            {STACK_GROUPS.map((group, idx) => (
              <motion.div
                key={group.layer}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.08 }}
                className="abyss-card rounded-2xl p-5"
              >
                <p className="font-mono text-[11px] text-cyan-300 mb-3">{group.layer}</p>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="text-xs text-slate-200 bg-slate-900/90 border border-slate-700/70 px-2.5 py-1 rounded-lg"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Terminal Abisal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="abyss-card rounded-2xl overflow-hidden border-cyan-400/25"
          >
            <div className="flex items-center justify-between px-4 py-3 bg-slate-950/70 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                <span className="font-mono text-xs text-slate-400 ml-2 flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                  abyss-shell — bash
                </span>
              </div>
              <div className="flex gap-1.5">
                {['help', 'stack', 'projects', 'contact'].map((quick) => (
                  <button
                    key={quick}
                    type="button"
                    onClick={() => runCommand(quick)}
                    className="font-mono text-[10px] text-cyan-300 bg-cyan-950/60 hover:bg-cyan-900/60 border border-cyan-400/25 px-2 py-0.5 rounded cursor-pointer"
                  >
                    {quick}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 font-mono text-xs space-y-2.5 min-h-[250px] max-h-[300px] overflow-y-auto">
              {history.map((entry, idx) => (
                <div key={idx} className="space-y-1">
                  {entry.cmd && (
                    <div className="text-emerald-300">
                      <span className="text-cyan-400">lincoln@abyss:~$</span> {entry.cmd}
                    </div>
                  )}
                  {entry.out.map((line, i) => (
                    <div key={i} className="text-slate-300 whitespace-pre-wrap">
                      {line}
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 px-4 py-3 bg-slate-950/60 border-t border-slate-800 font-mono text-xs"
            >
              <span className="text-cyan-400 shrink-0">lincoln@abyss:~$</span>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="escribe 'help', 'stack', 'projects'..."
                aria-label="Comando de terminal"
                className="w-full bg-transparent text-slate-100 placeholder:text-slate-500 focus:outline-none"
              />
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
