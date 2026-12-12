import React from "react";
import { Reveal, Stagger, StaggerItem } from "@moderno/motion";
import { ProductIcon } from "./ProductIcon";

interface Service {
  number: string;
  title: string;
  benefit: string;
  description: string;
  icon: string;
  /** Valor de `?tipo=` que preselecciona el formulario de contacto. */
  contactType: string;
}

/**
 * "Qué hacemos": capacidades de la compañía presentadas por beneficio.
 * Cada tarjeta deriva en una consulta real al formulario de contacto.
 */
const SERVICES: Service[] = [
  {
    number: "01",
    title: "Desarrollo de software a medida",
    benefit: "Sistemas diseñados para tu operación",
    description:
      "Plataformas y aplicaciones pensadas para el problema concreto de tu organización, con la misma base técnica del ecosistema Moderno.",
    icon: "code",
    contactType: "desarrollo",
  },
  {
    number: "02",
    title: "Inteligencia artificial y agentes",
    benefit: "Automatización y asistencia inteligente",
    description:
      "Asistentes y automatización para resolver tareas, responder consultas y acelerar procesos de trabajo.",
    icon: "sparkles",
    contactType: "ia",
  },
  {
    number: "03",
    title: "Automatización e integraciones",
    benefit: "Sistemas que trabajan conectados",
    description:
      "Conexión entre tus herramientas para que la información fluya entre sistemas en lugar de perderse entre tareas manuales.",
    icon: "cpu",
    contactType: "automatizacion",
  },
  {
    number: "04",
    title: "Infraestructura y soluciones tecnológicas",
    benefit: "Herramientas y archivos disponibles, siempre",
    description:
      "Almacenamiento, acceso e infraestructura conectados para operar con continuidad desde cualquier lugar.",
    icon: "server",
    contactType: "infraestructura",
  },
];

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="soluciones"
      aria-labelledby="services-heading"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-24 border-t border-white/[0.06] px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
    >
      <Reveal>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--moderno-accent-light)]">
              Qué hacemos
            </p>
            <h2
              id="services-heading"
              className="mt-4 text-balance text-4xl font-medium leading-[1.04] tracking-[-0.045em] text-[var(--moderno-text)] sm:text-5xl"
            >
              De una idea a una solución.
            </h2>
          </div>

          <p className="text-pretty text-[15px] font-light leading-relaxed text-[var(--moderno-text-muted)] sm:text-base">
            No vendemos tecnología por la tecnología: cada desarrollo,
            automatización o integración está pensado para resolver una
            operación concreta de tu empresa.
          </p>
        </div>
      </Reveal>

      <Stagger className="mt-14 grid gap-5 sm:grid-cols-2">
        {SERVICES.map((service) => (
          <StaggerItem key={service.number} className="h-full">
            <article className="group flex h-full flex-col rounded-3xl border border-white/[0.075] bg-white/[0.02] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.18] hover:bg-white/[0.04] sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.03] text-[var(--moderno-accent-light)] transition-transform duration-300 group-hover:scale-105">
                  <ProductIcon name={service.icon} className="h-5 w-5" />
                </span>
                <span className="text-xs font-light tabular-nums text-[var(--moderno-text-subtle)]">
                  {service.number}
                </span>
              </div>

              <h3 className="mt-6 text-xl font-medium tracking-[-0.025em] text-[var(--moderno-text)] sm:text-2xl">
                {service.title}
              </h3>
              <p className="mt-1.5 text-sm font-medium text-[var(--moderno-accent-light)]">
                {service.benefit}
              </p>
              <p className="mt-3 flex-1 text-sm font-light leading-relaxed text-[var(--moderno-text-muted)] sm:text-[15px]">
                {service.description}
              </p>

              <a
                href={`/?tipo=${service.contactType}#contacto`}
                className="moderno-focus mt-6 inline-flex w-fit items-center gap-1.5 rounded border-t border-white/[0.06] pt-5 text-sm font-medium text-[var(--moderno-text)] transition-colors hover:text-[var(--moderno-accent-light)]"
                aria-label={`Consultar por ${service.title}`}
              >
                Consultar por esto
                <svg
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.75}
                    d="M5 12h14m0 0-6-6m6 6-6 6"
                  />
                </svg>
              </a>
            </article>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
};
