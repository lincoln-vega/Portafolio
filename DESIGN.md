# DESIGN.md — Portafolio Abisal (Lincoln Vega Hidalgo)

## 1. Concepto
**De la Superficie al Abismo:** Experiencia de *scrollytelling* por profundidad oceánica que conecta el Frontend (superficie iluminada) con el Backend e infraestructura (fosa abisal bioluminiscente).

## 2. Mapa de Profundidad
1. **0 m — Superficie (`#superficie`):** Hero, disponibilidad, CTAs (Proyectos, CV PDF) y medidor de profundidad en vivo.
2. **-250 m — Zona Crepuscular (`#experiencia`):** Experiencia comercial (Barton, Consultoría TI) y coordinación técnica.
3. **-1,200 m — Zona Batipelágica (`#proyectos`):** Casos de estudio interactivos con ventanas expandibles (`layoutId`): Academia Preuniversitaria Virtual, Yaku Sabor, Sistema Modular Multi-Tenant.
4. **-3,800 m — Zona Abisal (`#nucleo`):** Stack técnico por capas + Terminal interactiva (`help`, `whoami`, `stack`, `projects`, `contact`).
5. **-6,000 m — Lecho Marino (`#contacto`):** Certificaciones (Cisco, ASEZ) y contacto directo.

## 3. Design Tokens
- **Gradiente de profundidad (scroll-linked):**
  - Superficie (`0%`): `#0B2545`
  - Crepuscular (`25%`): `#071A33`
  - Batipelágica (`55%`): `#040E1C`
  - Abismo (`100%`): `#020409`
- **Superficies de tarjetas:** `rgba(8, 20, 38, 0.72)` con `backdrop-filter: blur(14px)` y borde `rgba(56, 189, 248, 0.16)` (hover: `rgba(34, 211, 238, 0.45)`).
- **Acentos bioluminiscentes:**
  - Primario: `#22D3EE` (Cian abisal)
  - Secundario: `#34D399` (Esmeralda orgánico)
- **Texto:** Primario `#F1F5F9` | Secundario `#94A3B8` | Muted `#64748B`
- **Tipografías:** `Space Grotesk` (display/headings), `Inter` (cuerpo), `JetBrains Mono` (HUD de profundidad, badges técnicos, terminal).
- **Física & Accesibilidad:** Springs suaves (`stiffness: 110, damping: 18`), soporte `useReducedMotion()` y contraste WCAG AA.
