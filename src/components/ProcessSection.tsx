import React from "react";
import { Reveal, Stagger, StaggerItem } from "@moderno/motion";

const STEPS = [
  {
    number: "01",
    title: "Análisis",
    description:
      "Comprendemos el problema, las necesidades y los objetivos antes de proponer cualquier solución.",
  },
  {
    number: "02",
    title: "Diseño y arquitectura",
    description:
      "Definimos la solución técnica y la experiencia de usuario sobre una base sólida y escalable.",
  },
  {
    number: "03",
    title: "Desarrollo",
    description:
      "Construimos, integramos y probamos cada pieza con foco en el uso real.",
  },
  {
    number: "04",
    title: "Implementación",
    description:
      "Publicamos y verificamos que todo funcione en el entorno de producción.",
  },
  {
    number: "05",
    title: "Evolución",
    description:
      "Mantenimiento, mejoras y nuevas funcionalidades a medida que el proyecto crece.",
  },
];

export const ProcessSection: React.FC = () => {
  return (
    <section
      id="proceso"
      aria-labelledby="process-heading"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
    >
      <Reveal>
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--moderno-accent-light)]">
            Cómo trabajamos
          </p>
          <h2
            id="process-heading"
            className="mt-4 text-balance text-4xl font-medium leading-[1.04] tracking-[-0.045em] text-[var(--moderno-text)] sm:text-5xl"
          >
            Un método claro, de principio a fin.
          </h2>
        </div>
      </Reveal>

      <Stagger className="relative mt-14">
        {/* Línea de progreso del proceso (decorativa, el contenido es la lista) */}
        <div
          aria-hidden="true"
          className="absolute left-0 right-0 top-[5px] hidden h-px bg-white/[0.07] lg:block"
        />
        <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((step) => (
            <StaggerItem key={step.number}>
              <li>
                <span
                  className="relative z-10 block h-[11px] w-[11px] rounded-full border border-[var(--moderno-accent)]/60 bg-[var(--moderno-background-alt)]"
                  aria-hidden="true"
                />
                <p className="mt-5 text-xs font-medium tabular-nums text-[var(--moderno-accent-light)]">
                  {step.number}
                </p>
                <h3 className="mt-2 text-lg font-medium tracking-[-0.02em] text-[var(--moderno-text)]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm font-light leading-relaxed text-[var(--moderno-text-muted)]">
                  {step.description}
                </p>
              </li>
            </StaggerItem>
          ))}
        </ol>
      </Stagger>

      <Reveal className="mt-12">
        <p className="max-w-xl text-pretty text-[15px] font-light leading-relaxed text-[var(--moderno-text-muted)]">
          ¿Tenés un proyecto en mente?{" "}
          <a
            href="#contacto"
            className="moderno-focus rounded font-medium text-[var(--moderno-text)] underline-offset-4 transition-colors hover:text-[var(--moderno-accent-light)] hover:underline"
          >
            Contanos en qué etapa estás
          </a>{" "}
          y lo analizamos.
        </p>
      </Reveal>
    </section>
  );
};
