import React from "react";
import { Reveal, Stagger, StaggerItem } from "@moderno/motion";

interface Modalidad {
  title: string;
  description: string;
  benefit: string;
  icon: string;
  contactoType: string;
}

/**
 * Sección de modalidades de desarrollo de Moderno Factory.
 * Profundiza en las tres modalidades: a medida, híbrido y prediseñadas.
 * Deriva a consultas reales con preselección de tipo de proyecto.
 */
const MODALIDADES: Modalidad[] = [
  {
    title: "Desarrollo a medida",
    benefit: "Sistemas diseñados para tu operación",
    description:
      "Construcción de aplicaciones web personalizadas, plataformas empresariales y arquitecturas cloud a medida, desde el relevamiento de requerimientos hasta la implementación final. Cada sistema es único para el cliente específico.",
    icon: "code",
    contactoType: "desarrollo",
  },
  {
    title: "Desarrollo híbrido",
    benefit: "Base existente y adaptación",
    description:
      "Utilización de soluciones o bases tecnológicas existentes (Productos Moderno Access, Play, Cloud) y adaptación a las necesidades específicas del cliente. Personalización de módulosalready existentes e integración con sistemas terceros.",
    icon: "cpu",
    contactoType: "hibrido",
  },
  {
    title: "Soluciones prediseñadas",
    benefit: "Productos propios disponibles",
    description:
      "Contratación de productos propios que ya están desarrollados y disponibles: Moderno Access, Moderno Play, Hosting Premium, Mercatto, Academia Online. Inmediato, con CTA a sus respectivos dominios.",
    icon: "server",
    contactoType: "prediseñado",
  },
];

export const ModalidadesSection: React.FC = () => {
  return (
    <section
      id="modalidades"
      aria-labelledby="modalidades-heading"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-24 border-t border-white/[0.06] px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
    >
      <Reveal>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--moderno-accent-light)]">
              Modalidades de desarrollo
            </p>
            <h2
              id="modalidades-heading"
              className="mt-4 text-balance text-4xl font-medium leading-[1.04] tracking-[-0.045em] text-[var(--moderno-text)] sm:text-5xl"
            >
              De la idea al modelo correcto
            </h2>
            <p className="text-pretty text-[15px] font-light leading-relaxed text-[var(--moderno-text-muted)] sm:text-base">
              Elegí la modalidad que mejor se adapta a tus necesidades y objetivos.
              Cada una tiene diferentes costos, tiempos y niveles de personalización.
            </p>
          </div>

          <div className="hidden lg:block">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--moderno-accent-light)]">
              Soluciones
            </p>
          </div>
        </div>
      </Reveal>

      <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {MODALIDADES.map((modalidad) => (
          <StaggerItem key={modalidad.title} className="h-full">
            <article
              className="group flex h-full flex-col rounded-3xl border border-white/[0.075] bg-white/[0.02] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.18] hover:bg-white/[0.04] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.03] text-[var(--moderno-accent-light)] transition-transform duration-300 group-hover:scale-105">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.75}
                      d="M13 16l-4-4 4-4m0 0l-4 4 4 4m-5.66-5.66l4.244-4.243 4.243 4.244m-6.364 6.363L16 21l4.445-4.444m5.367-1.829L21 16l-4.445 4.444m1.732-3.732a4 4 0 010 5.656m7.532-5.032L21 9m-4.532-3.532a4 4 0 115.656-5.656M10 7a3 3 0 003-3h3m-3.856 4.856a4.5 4.5 0 111.06 1.06l2.082 2.082 1.414-1.414a4.5 4.5 0 010-6.364l-2.082 2.082-1.414 1.414a4.5 4.5 0 01-6.364 0z"
                    />
                  </svg>
                </span>
                <span className="text-xs font-light tabular-nums text-[var(--moderno-text-subtle)]">
                  {MODALIDADES.indexOf(modalidad) + 1}
                </span>
              </div>

              <h3 className="mt-6 text-xl font-medium tracking-[-0.025em] text-[var(--moderno-text)] sm:text-2xl">
                {modalidad.title}
              </h3>
              <p className="mt-1.5 text-sm font-medium text-[var(--moderno-accent-light)]">
                {modalidad.benefit}
              </p>
              <p className="mt-3 flex-1 text-sm font-light leading-relaxed text-[var(--moderno-text-muted)] sm:text-[15px]">
                {modalidad.description}
              </p>

              <a
                href={`/?tipo=${modalidad.contactoType}#contacto`}
                className="moderno-focus mt-6 inline-flex w-fit items-center gap-1.5 rounded border-t border-white/[0.06] pt-5 text-sm font-medium text-[var(--moderno-text)] transition-colors hover:text-[var(--moderno-accent-light)]"
                aria-label={`Consultar sobre ${modalidad.title}`}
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