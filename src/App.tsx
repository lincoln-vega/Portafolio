// Aplicación principal: orquesta el fondo abisal, HUD de profundidad y zonas de scroll
import { AbyssBackdrop } from './components/AbyssBackdrop';
import { DepthHud } from './components/DepthHud';
import { HeroSurface } from './components/HeroSurface';
import { ExperienceZone } from './components/ExperienceZone';
import { ProjectsZone } from './components/ProjectsZone';
import { AbyssCoreZone } from './components/AbyssCoreZone';
import { ContactTrench } from './components/ContactTrench';

export default function App() {
  return (
    <div className="relative min-h-screen">
      <AbyssBackdrop />
      <DepthHud />
      <main>
        <HeroSurface />
        <ExperienceZone />
        <ProjectsZone />
        <AbyssCoreZone />
        <ContactTrench />
      </main>
    </div>
  );
}
