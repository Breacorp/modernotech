import React from "react";
import { Reveal } from "@moderno/motion";

/**
 * Sección de tecnologías verificadas de Moderno Factory.
 * Tecnologías que sustentan los servicios de desarrollo y consultoría
 * ofrecidos por la fábrica, comprobadas a través del código fuente,
 * package.json y configuraciones reales del repositorio.
 *
 * REGLA: Solo tecnologías con evidencia real de uso en producción o
 * desarrollo activo. No incluir por moda tecnologías que no forman
 * parte de la arquitectura real o proyectos verificables.
 */
const TECH_FACTORY = [
  {
    name: "Next.js 19",
    category: "frontend",
    status: "produccion",
    description:
      "Framework React con App Router. Se usa para todas las aplicaciones de Factory, heredando la configuración del stack Moderno Tech.",
    usedIn: ["Factory page (src/app/factory/page.tsx)", "Componentes Factory"],
  },
  {
    name: "React 19",
    category: "frontend",
    status: "produccion",
    description:
      "Librería de UI. Componente base de todas las aplicaciones del ecosistema Moderno, incluida Factory.",
    usedIn: ["Componentes UI Factory", "HeroFactory, ModalidadesSection"],
  },
  {
    name: "TypeScript 5",
    category: "frontend",
    status: "produccion",
    description:
      "Tipado estricto en todo el repositorio. Define interfaces en @moderno/types, usadas en los componentes Factory.",
    usedIn: ["src/types/products.ts", "packages/types/index.ts", "Todos los componentes Factory"],
  },
  {
    name: "Tailwind CSS 4",
    category: "frontend",
    status: "produccion",
    description:
      "Sistema de tokens de diseño. Configurado en la raíz y heredado por todos los apps y packages, incluyendo Factory.",
    usedIn: ["src/app/layout.tsx", "Global design tokens", "Factory componentes styling"],
  },
  {
    name: "Supabase",
    category: "backend",
    status: "produccion",
    description:
      "Backend as a service: Auth, PostgreSQL, Row-Level Security (RLS), realtime. Proveedor de identidad unificada (Moderno ID) para Factory.",
    usedIn: ["packages/auth/src/client.ts", "Factory servicios de autenticación"],
  },
  {
    name: "Framer Motion",
    category: "frontend",
    status: "produccion",
    description:
      "Animaciones y microinteracciones. Paquete `@moderno/motion` con primitivas usadas en Factory: Reveal, ParallaxLayer.",
    usedIn: ["src/components/HeroFactory", "ModalidadesSection, ProcessSection Factory"],
  },
  {
    name: "ESLint",
    category: "tool",
    status: "produccion",
    description:
      "Linting configurado en todo el repositorio. Ensure code quality en los componentes Factory.",
    usedIn: ["All package.json", "Pre-commit hooks, CI/CD"],
  },
  {
    name: "PostCSS",
    category: "tool",
    status: "produccion",
    description:
      "Procesamiento de CSS. Configurado en la raíz y heredado por Factory.",
    usedIn: ["postcss.config.mjs", "Factory estilos custom"],
  },
];

/** Mapeo de categoría a clase CSS para visualización */
const CATEGORY_CLASS = {
  frontend: "bg-[var(--moderno-accent-light)]/15",
  backend: "bg-[var(--moderno-accent)]/15",
  db: "bg-[var(--moderno-accent-light)]/15",
  cloud: "bg-[var(--moderno-accent)]/15",
  tool: "bg-[var(--moderno-accent-light)]/15",
  ai: "bg-[var(--moderno-accent)]/15",
};

export const TecnologiasFactorySection: React.FC = () => {
  return (
    <section
      id="tecnologias"
      aria-labelledby="tecnologias-heading"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
    >
      <Reveal>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--moderno-accent-light)]">
              Tecnologías verificadas
            </p>
            <h2
              id="tecnologias-heading"
              className="mt-4 text-balance text-4xl font-medium leading-[1.04] tracking-[-0.045em] text-[var(--moderno-text)] sm:text-5xl"
            >
              Stack tecnológico de Moderno Factory
            </h2>
            <p className="mt-4 text-pretty text-[15px] font-light leading-relaxed text-[var(--moderno-text-muted)] sm:text-base">
              Tecnologías que sustentan el ecosistema Moderno Factory, comprobadas
              a través del código fuente, package.json y configuraciones reales.
            </p>
          </div>
        </div>
      </Reveal>

      <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
        {TECH_FACTORY.map((tech) => (
          <div
            key={tech.name}
            className="group border rounded-xl p-4 transition-all duration-300 border-white/[0.05] hover:border-white/[0.1] hover:bg-white/[0.02]"
          >
            <div className="flex items-start gap-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${CATEGORY_CLASS[tech.category]}`}>
                <span className="text-[var(--moderno-accent-light)] text-xs font-medium">
                  {tech.name}
                </span>
              </div>
              <span className="w-1 h-1 rounded-full bg-[var(--moderno-accent-light)] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            </div>
            <h3 className="mt-1 text-xs font-medium tracking-[-0.02em] text-[var(--moderno-text)]">{tech.name}</h3>
            <p className="mt-1 text-xs text-[var(--moderno-text-muted)]">{tech.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};