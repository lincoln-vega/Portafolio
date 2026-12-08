// Datos centralizados del portafolio, sincronizados con CV Harvard y GitHub

export interface DepthZone {
  id: string;
  depth: string;
  name: string;
  subtitle: string;
}

export interface ExperienceItem {
  company: string;
  location: string;
  role: string;
  period: string;
  highlight: string;
  bullets: string[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  depthTag: string;
  title: string;
  tagline: string;
  summary: string;
  architecture: string[];
  stack: string[];
  repoUrl: string;
  secondaryRepoUrl?: string;
  secondaryRepoLabel?: string;
  demoUrl?: string;
  accent: 'cyan' | 'emerald';
}

export const PROFILE = {
  name: 'Lincoln Vega Hidalgo',
  shortName: 'Lincoln Vega',
  role: 'Desarrollador Backend / Full Stack Jr.',
  subRole: 'Java (Spring Boot) • Python (FastAPI) • React • PostgreSQL',
  status: 'Disponible para prácticas preprofesionales y proyectos',
  location: 'Lima, Perú',
  phone: '+51 910 286 670',
  whatsappUrl: 'https://wa.me/51910286670',
  email: 'lincolvegahidalgo@gmail.com',
  githubUrl: 'https://github.com/lincoln-vega',
  linkedinUrl: 'https://linkedin.com/in/lincoln-vega-hidalgo-09a0a0165',
  cvUrl: '/CV_Lincoln_Vega.pdf',
  education: [
    {
      institution: 'Universidad Tecnológica del Perú (UTP)',
      degree: 'Ingeniería de Sistemas e Informática',
      detail: 'Culminando 7.° ciclo (inicio de 8.° ciclo en marzo 2027) · 2023 – Actualidad',
    },
    {
      institution: 'CIBERTEC',
      degree: 'Estudios Técnicos en Computación e Informática',
      detail: 'Base técnica sólida en desarrollo y sistemas · 2022 – 2023',
    },
  ],
};

export const DEPTH_ZONES: DepthZone[] = [
  { id: 'superficie', depth: '0 m', name: 'Superficie', subtitle: 'Presentación & Visión' },
  { id: 'experiencia', depth: '-250 m', name: 'Zona Crepuscular', subtitle: 'Experiencia Real' },
  { id: 'proyectos', depth: '-1,200 m', name: 'Zona Batipelágica', subtitle: 'Casos de Estudio' },
  { id: 'nucleo', depth: '-3,800 m', name: 'Zona Abisal', subtitle: 'Stack & Terminal' },
  { id: 'contacto', depth: '-6,000 m', name: 'Fosa Oceánica', subtitle: 'Credenciales & Contacto' },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: 'Barton',
    location: 'Lima, Perú',
    role: 'Desarrollador Web y Backend (Proyecto Freelance)',
    period: 'Enero 2026 – Febrero 2026',
    highlight: 'Producción real bajo tráfico concurrente',
    bullets: [
      'Desplegué y optimicé dos plataformas web comerciales en hosting 20i preparadas para soportar picos de tráfico en vivo desde campañas y directos de TikTok.',
      'Diseñé un sistema interno de control de asistencia conectado a MySQL para el registro trazable de jornadas laborales e incidencias.',
      'Programé un bot en Telegram con PHP y JavaScript integrado mediante APIs para automatizar alertas operativas en tiempo real.',
    ],
    tags: ['PHP', 'MySQL', 'JavaScript', 'Telegram Bot API', 'Hosting 20i'],
  },
  {
    company: 'Servicios Independientes de TI & Soporte',
    location: 'Lima, Perú',
    role: 'Consultor Técnico Independiente',
    period: 'Abril 2024 – Actualidad',
    highlight: 'Infraestructura, Linux/Windows & Redes',
    bullets: [
      'Mantenimiento, diagnóstico y configuración de hardware, redes y entornos Windows y Linux para clientes residenciales y comerciales.',
      'Resolución de incidencias en conexiones remotas multiplataforma hacia bases de datos y soporte técnico especializado.',
    ],
    tags: ['Linux', 'Windows', 'Redes', 'SQL Remoto', 'Diagnóstico'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'academia-preu',
    depthTag: 'CASE 01 · -1,200m · CLOUD & 3-LAYER SECURITY',
    title: 'Plataforma Integral Academia Preuniversitaria Virtual',
    tagline: '3 portales sincronizados (Estudiante, Docente, Admin) con despliegue en Fly.io, Vercel y Supabase.',
    summary:
      'Plataforma académica completa con clases en vivo, simulacros tipo admisión, gestión de pagos por voucher y comunicación interna. Coordiné la integración técnica del equipo bajo flujo Git/PRs siendo el contribuidor principal del backend.',
    architecture: [
      'Módulos Docente–Estudiante: APIs REST en FastAPI y vistas en React para mensajería interna, notificaciones, asignación de cursos, tareas con archivos y visor de PDFs.',
      'Validación en 3 capas: controles consistentes en frontend, backend (FastAPI/Pydantic) y base de datos (PostgreSQL + Supabase RLS) contra manipulación e inserciones indebidas.',
      'Infraestructura & Testing: Docker en Fly.io (API), Vercel (Frontend), Supabase (Auth JWT + Storage) y suite automatizada con pytest.',
    ],
    stack: ['FastAPI', 'React 19', 'TypeScript', 'Supabase', 'PostgreSQL', 'Docker', 'Fly.io', 'pytest'],
    repoUrl: 'https://github.com/lincoln-vega/Backend-ProyectoFinal',
    secondaryRepoUrl: 'https://github.com/lincoln-vega/Front-ProyectoFinal',
    secondaryRepoLabel: 'Frontend',
    demoUrl: 'https://front-proyecto-final-kappa.vercel.app',
    accent: 'cyan',
  },
  {
    id: 'yaku-sabor',
    depthTag: 'CASE 02 · -1,850m · JAVA ENTERPRISE & RBAC',
    title: 'Yaku Sabor — Gestión de Restaurante Marino',
    tagline: 'API REST en Java 17 y Spring Boot 3 con autenticación JWT y control granular para 4 roles.',
    summary:
      'Sistema integral de pedidos, cocina y salón diseñado para operaciones concurrentes de restaurante con arquitectura por capas y contenedorización.',
    architecture: [
      'Seguridad RBAC con Spring Security + JWT diferenciando permisos entre Administrador, Cliente, Cocina y Mozo.',
      'Endpoints transaccionales optimizados sobre PostgreSQL para evitar conflictos en comandas y mesas.',
      'Empaquetado reproducible con Docker y frontend desplegado en producción en Vercel.',
    ],
    stack: ['Java 17', 'Spring Boot 3', 'Spring Security', 'JWT', 'PostgreSQL', 'Docker', 'Vercel'],
    repoUrl: 'https://github.com/lincoln-vega/Yakusabor-web',
    demoUrl: 'https://yakusabor-web.vercel.app/Frontend/Principal/HTML/index.html',
    accent: 'emerald',
  },
  {
    id: 'multi-tenant',
    depthTag: 'CASE 03 · -2,400m · SAAS & OFFLINE-FIRST',
    title: 'Sistema de Gestión Modular Multi-Tenant (Backend)',
    tagline: 'Arquitectura SaaS aislada por tenant (negocio_id) con cola de sincronización offline-first.',
    summary:
      'Backend modular orientado a PyMEs y locales con conectividad intermitente, adaptado al régimen tributario RUS (SUNAT - Perú).',
    architecture: [
      'Aislamiento estricto por negocio_id, activación dinámica de módulos y contratos OpenAPI.',
      'Motor de cola de sincronización offline-first (COLA_SYNC) con migraciones automáticas.',
      'Despliegue serverless en Vercel conectado a PostgreSQL.',
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'OpenAPI', 'Vercel Serverless'],
    repoUrl: 'https://github.com/lincoln-vega/APP_ModularDeGestion',
    accent: 'cyan',
  },
];

export const STACK_GROUPS = [
  {
    layer: 'CAPA 01 · BACKEND & APIS',
    items: ['Java 17', 'Spring Boot 3', 'Spring Security', 'Python', 'FastAPI', 'pytest', 'PHP', 'Node.js', 'REST / JWT'],
  },
  {
    layer: 'CAPA 02 · DATOS & BaaS',
    items: ['PostgreSQL', 'MySQL', 'SQL Server', 'Supabase (Auth/Storage/RLS)', 'Modelado Multi-Tenant'],
  },
  {
    layer: 'CAPA 03 · FRONTEND & MOTION',
    items: ['React 19', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'JavaScript ES6+', 'PWA', 'HTML5 / CSS3'],
  },
  {
    layer: 'CAPA 04 · DEVOPS & AI WORKFLOW',
    items: ['Docker', 'Linux', 'Git & GitHub PRs', 'Fly.io', 'Vercel', 'Hosting 20i', 'AI-Assisted Dev (MCP)'],
  },
];

export const CREDENTIALS = [
  {
    title: 'Cisco Networking Academy — Introduction to Cybersecurity',
    subtitle: 'Insignia verificada en Credly',
    url: 'https://www.credly.com/badges/7ee95db8-a32b-42a6-b60f-8ca4df13d853/public_url',
  },
  {
    title: 'Voluntario Internacional ASEZ (Asociados a la ONU)',
    subtitle: 'Coordinación de iniciativas ambientales y alineación con ODS',
  },
];
