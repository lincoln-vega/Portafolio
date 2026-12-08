// Fondo abisal fotorrealista con movimiento orgánico del mar (feTurbulence) y rayos de luz subacuáticos reales
import { useEffect, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

const DEEP_MOTES = [
  { id: 1, x: '14%', y: '58%', size: 2.5, delay: 0.2, duration: 9, color: 'rgba(34, 211, 238, 0.45)' },
  { id: 2, x: '82%', y: '64%', size: 3, delay: 1.5, duration: 11, color: 'rgba(52, 211, 153, 0.35)' },
  { id: 3, x: '34%', y: '76%', size: 2, delay: 0.8, duration: 10, color: 'rgba(56, 189, 248, 0.4)' },
  { id: 4, x: '68%', y: '82%', size: 2.5, delay: 2.1, duration: 12, color: 'rgba(34, 211, 238, 0.4)' },
];

export function AbyssBackdrop() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const turbRef = useRef<SVGFETurbulenceElement | null>(null);

  // Parallax y transición suave hacia la fosa abisal al hacer scroll
  const imageY = useTransform(scrollYProgress, [0, 0.42], [0, -240]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.32, 0.52], [1, 0.45, 0]);
  const raysOpacity = useTransform(scrollYProgress, [0, 0.38], [1, 0]);
  const bioOpacity = useTransform(scrollYProgress, [0.3, 0.7, 1], [0, 0.55, 0.85]);

  // Anima suavemente la frecuencia de turbulencia para que la propia foto del mar ondule sin verse artificial
  useEffect(() => {
    if (prefersReduced) return;
    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = (now - start) * 0.00085;
      if (turbRef.current) {
        const fx = 0.011 + Math.sin(t) * 0.004;
        const fy = 0.044 + Math.cos(t * 0.9) * 0.011;
        turbRef.current.setAttribute('baseFrequency', `${fx.toFixed(4)} ${fy.toFixed(4)}`);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReduced]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-[#020409]"
    >
      {/* Filtro SVG de ondulación real aplicado únicamente a la banda del agua */}
      <svg className="absolute w-0 h-0" aria-hidden="true">
        <defs>
          <filter id="ocean-ripple" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence
              ref={turbRef}
              type="fractalNoise"
              baseFrequency="0.012 0.048"
              numOctaves="2"
              seed="3"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="18"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Escena fotográfica de superficie e iceberg sumergido */}
      <motion.div
        className="absolute inset-x-0 top-0 h-[118vh]"
        style={{
          y: prefersReduced ? 0 : imageY,
          opacity: imageOpacity,
        }}
      >
        {/* Capa base nítida (cielo y punta del iceberg sin distorsión) */}
        <img
          src="/images/iceberg-bg.jpg"
          alt=""
          className="w-full h-full object-cover object-center"
        />

        {/* Segunda capa recortada a la zona del mar + agua sumergida con oleaje orgánico */}
        {!prefersReduced && (
          <motion.img
            src="/images/iceberg-bg.jpg"
            alt=""
            className="absolute inset-0 w-full h-full object-cover object-center scale-[1.035]"
            style={{
              filter: 'url(#ocean-ripple)',
              WebkitMaskImage:
                'linear-gradient(180deg, transparent 25%, rgba(0,0,0,0.9) 34%, rgba(0,0,0,0.95) 68%, transparent 100%)',
              maskImage:
                'linear-gradient(180deg, transparent 25%, rgba(0,0,0,0.9) 34%, rgba(0,0,0,0.95) 68%, transparent 100%)',
            }}
            animate={{ y: [0, 4, -2, 0], x: [-4, 4, -4] }}
            transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}

        {/* Scrim móvil superior para garantizar contraste WCAG sobre cielo/hielo claro */}
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(2, 6, 14, 0.56) 0%, rgba(2, 6, 14, 0.72) 55%, #020409 100%)',
          }}
        />

        {/* Degradado selectivo en escritorio: cielo nítido arriba, oscuridad progresiva bajo el agua */}
        <div
          className="hidden md:block absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(2, 6, 14, 0.06) 0%, rgba(2, 6, 14, 0.14) 28%, rgba(2, 6, 14, 0.58) 52%, rgba(2, 4, 9, 0.92) 82%, #020409 100%)',
          }}
        />

        {/* Rayos de luz solar filtrándose bajo la superficie del agua (God Rays difusos) */}
        <motion.div
          className="absolute inset-x-0 top-[31%] h-[68%] overflow-hidden mix-blend-screen"
          style={{ opacity: raysOpacity }}
        >
          <motion.div
            className="absolute -top-10 left-[12%] w-[44%] h-full origin-top"
            style={{
              background:
                'conic-gradient(from 168deg at 50% 0%, transparent 0deg, rgba(186, 230, 253, 0.24) 10deg, transparent 22deg, rgba(56, 189, 248, 0.16) 32deg, transparent 44deg)',
              filter: 'blur(26px)',
            }}
            animate={
              prefersReduced
                ? undefined
                : { rotate: [-2.5, 2.5, -2.5], opacity: [0.55, 0.9, 0.55] }
            }
            transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          />

          <motion.div
            className="absolute -top-8 left-[42%] w-[48%] h-full origin-top"
            style={{
              background:
                'conic-gradient(from 162deg at 50% 0%, transparent 0deg, rgba(125, 211, 252, 0.22) 12deg, transparent 26deg, rgba(52, 211, 153, 0.1) 36deg, transparent 48deg)',
              filter: 'blur(30px)',
            }}
            animate={
              prefersReduced
                ? undefined
                : { rotate: [2, -3, 2], opacity: [0.45, 0.85, 0.45] }
            }
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
          />

          {/* Brillo especular suave deslizándose en la línea de flotación */}
          {!prefersReduced && (
            <motion.div
              className="absolute top-0 inset-x-0 h-[14%]"
              style={{
                background:
                  'radial-gradient(ellipse 65% 50% at 50% 25%, rgba(186, 230, 253, 0.28) 0%, transparent 72%)',
                filter: 'blur(14px)',
              }}
              animate={{ x: ['-4%', '4%', '-4%'], opacity: [0.45, 0.8, 0.45] }}
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}
        </motion.div>
      </motion.div>

      {/* Partículas bioluminiscentes discretas solo en la zona profunda */}
      <motion.div className="absolute inset-0" style={{ opacity: bioOpacity }}>
        {!prefersReduced &&
          DEEP_MOTES.map((mote) => (
            <motion.span
              key={mote.id}
              className="absolute rounded-full"
              style={{
                left: mote.x,
                top: mote.y,
                width: mote.size,
                height: mote.size,
                backgroundColor: mote.color,
                boxShadow: `0 0 10px ${mote.color}`,
              }}
              animate={{ y: [0, -18, 0], opacity: [0.25, 0.75, 0.25] }}
              transition={{
                duration: mote.duration,
                delay: mote.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
      </motion.div>
    </div>
  );
}
