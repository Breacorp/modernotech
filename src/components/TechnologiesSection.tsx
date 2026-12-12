import React from "react";
import { Reveal } from "@moderno/motion";

/** Tecnologías verificadas presentes en los package.json y configuración del repositorio.
 *  Cada entrada incluye: nombre, categoría, estado (producción/evaluación) y descripción
 *  basada en su uso real en el códigobase. No se incluyen dependencias meramente
 *  instaladas sin experiencia de producción demostrada. */
type TechEntry = {
  name: string;
  category: "frontend" | "backend" | "database" | "cloud" | "devops" | "ai" | "security" | "ui";
  status: "produccion" | "evaluacion" | "desarrollo";
  description: string;
  usedIn: string[];
};

/** Stack tecnológico verificado de Moderno Tech, extraído del análisis
 *  de package.json, lockfiles, configuraciones y código fuente. */
const VERIFIED_TECH: TechEntry[] = [
  {
    name: "Next.js",
    category: "frontend",
    status: "produccion",
    description:
      "Framework React 19 con App Router. Se usa para toda la landing, apps admin, dashboard y auth.",
    usedIn: ["Landing page (src/app/page.tsx)", "Admin (apps/admin)", "Dashboard (apps/dashboard)", "Auth (apps/auth)"],
  },
  {
    name: "React 19",
    category: "frontend",
    status: "produccion",
    description:
      "Librería de UI. Componente base de todas las aplicaciones del ecosistema.",
    usedIn: [
      "Landing page components",
      "Admin dashboard",
      "Auth portal",
      "Styleguide",
    ],
  },
  {
    name: "TypeScript 5",
    category: "frontend",
    status: "produccion",
    description:
      "Tipado estricto en todo el repositorio. Define interfaces en @moderno/types, @moderno/config y packages UI.",
    usedIn: [
      "src/types/products.ts",
      "packages/types/index.ts",
      "packages/config/products.ts",
      "All app tsconfigs",
    ],
  },
  {
    name: "Tailwind CSS 4",
    category: "frontend",
    status: "produccion",
    description:
      "Sistema de tokens de diseño. Configurado en la raíz y heredado por todos los apps y packages.",
    usedIn: [
      "src/app/layout.tsx",
      "All app package.json",
      "Global design tokens",
    ],
  },
  {
    name: "Supabase",
    category: "backend",
    status: "produccion",
    description:
      "Backend as a service: Auth, PostgreSQL, Row-Level Security (RLS), realtime. El proveedor de identidad unificada (Moderno ID).",
    usedIn: [
      "packages/auth/src/client.ts",
      "packages/auth/src/useModernoAuth.ts",
      "src/lib/supabase.ts",
      "apps/*/package.json",
    ],
  },
  {
    name: "Framer Motion",
    category: "frontend",
    status: "produccion",
    description:
      "Animaciones y microinteracciones. Paquete `@moderno/motion` con primitivas: Reveal, ParallaxLayer, useMotionValue, effects presets.",
    usedIn: [
      "src/components/EcosystemOrbit.tsx",
      "src/components/ServicesSection.tsx",
      "src/components/ProcessSection.tsx",
      "src/components/FeaturedProducts.tsx",
    ],
  },
  {
    name: "PostgreSQL",
    category: "database",
    status: "produccion",
    description:
      "Base de datos relacional con Row-Level Security por cuenta/usuario. Cada producto oficial opera en su propio esquema (`access`, `cloud`, `pay`, `nova`, `hosting`, `factory`, `builder`).",
    usedIn: [
      "packages/database/MODERN_ID_INTEGRATION_STANDARD.md",
      "packages/auth/src/client.ts (chema references)",
      "backend schemas definidos en Prisma/Prisma-like",
    ],
  },
  {
    name: "Infraestructura Cloud",
    category: "cloud",
    status: "produccion",
    description:
      "Los productos Moderno Cloud, Access, Play, Pay, Mercatto y Nova operan sobre infraestructura cloud con certificaciones ISO 27001 y SOC 2 (mencionadas en privacy page). Los subdominios `* .moderno.com.ar` comparten el mismo entorno.",
    usedIn: [
      "src/data/products.ts (6 productos AVAILABLE con URLs * .moderno.com.ar)",
      "src/app/privacidad/page.tsx (certificaciones)",
      "README.md (arquitectura multi-tenant)",
    ],
  },
  {
    name: "Moderno ID (SSO)",
    category: "security",
    status: "produccion",
    description:
      "Identidad unificada mediante cookie `mp_token` dominio `.moderno.com.ar`. SSO cross-subdomain sobre Supabase Auth. Valida hostname con `isAllowedModernoHostname`.",
    usedIn: [
      "packages/auth/src/client.ts",
      "packages/auth/src/security.ts",
      "packages/auth/src/useModernoAuth.ts",
      "src/moderno-id-section (ModernoIdSection.tsx)",
    ],
  },
  {
    name: "UI Componentes @moderno/ui",
    category: "ui",
    status: "produccion",
    description:
      "Catálogo de componentes reutilizables: ModernoButton, ModernoBadge, ModernoIcon, ProductIcon, AreaLink, Stagger, Reveal, etc. Tema compartido vía @moderno/theme.",
    usedIn: [
      "src/components/ModernoButton.tsx",
      "src/components/ModernoIdSection.tsx",
      "src/components/FeaturedProducts.tsx",
      "Todos los componentes de landing",
    ],
  },
];

export const TechnologiesSection: React.FC = () => {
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
              Tecnologías
            </p>
            <h2
              id="tecnologias-heading"
              className="mt-4 text-balance text-4xl font-medium leading-[1.04] tracking-[-0.045em] text-[var(--moderno-text)] sm:text-5xl"
            >
              Stack tecnológico verificado
            </h2>
            <p className="mt-4 text-pretty text-[15px] font-light leading-relaxed text-[var(--moderno-text-muted)] sm:text-base">
              Tecnologías que sustentan el ecosistema Moderno Tech, comprobadas
              a través del código fuente, package.json y configuraciones reales.
            </p>
          </div>
        </div>
      </Reveal>

      <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
        {VERIFIED_TECH.map((tech) => (
          <div
            key={tech.name}
            className="group border rounded-xl p-4 transition-all duration-300 border-white/[0.05] hover:border-white/[0.1] hover:bg-white/[0.02]"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 bg-[var(--moderno-accent-light)]/15">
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