import React from "react";
import { ModernoButton } from "./ModernoButton";

const MODALIDADES = [
  {
    id: "a-medida",
    titulo: "Desarrollo a medida",
    descripcion:
      "Construcción de software desde cero, adaptado a los requisitos específicos de cada cliente. Desde el relevamiento hasta la implementación y mantenimiento.",
    icon: "",
    ctatext: "Consultar proyecto",
  },
  {
    id: "hibrido",
    titulo: "Desarrollo híbrido",
    descripcion:
      "Utilización de soluciones o bases tecnológicas existentes adaptadas a las necesidades del cliente. Combina componentes reutilizables con personalizaciones específicas.",
    icon: "",
    ctatext: "Más información",
  },
  {
    id: "prediseñado",
    titulo: "Soluciones prediseñadas",
    descripcion:
      "Contratación de productos propios ya desarrollados y disponibles. Acceso inmediato a funcionalidades comprobadas sin tiempos de desarrollo personalizado.",
    icon: "",
    ctatext: "Ver productos",
  },
];

export const ModalidadesDesarrollo: React.FC = () => {
  return (
    <section className="py-20 bg-[var(--moderno-background)] text-[var(--moderno-text)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-20">
          <div>
            <p className="text-sm font-medium text-[var(--moderno-text-muted)]">
              Modalidades de desarrollo
            </p>
            <h2 className="mt-3 text-4xl font-medium leading-[1.04] tracking-[-0.045em] sm:text-5xl">
              Cómo trabajamos
            </h2>
            <p className="mt-6 text-base font-light leading-relaxed text-[var(--moderno-text-muted)] sm:text-lg">
              En Moderno Tech ofrecemos tres modalidades para resolver necesidades
              tecnológicas, según el alcance, presupuesto y cronograma de cada proyecto.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {MODALIDADES.map((modalidad) => (
              <div
                key={modalidad.id}
                className="bg-[var(--moderno-surface-card)] border border-[var(--moderno-border)] rounded-xl p-6 hover:border-[var(--primary)]/30 transition-all"
              >
                <div className="h-12 w-12 rounded-xl bg-[var(--moderno-surface)] flex items-center justify-center mb-4">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    strokeCurrentColor
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 5v14m0 0-6-6m6 6 6-6"
                    />
                  </svg>
                </div>

                <h3 className="text-lg font-medium tracking-[-0.02em] text-[var(--moderno-text)]">
                  {modalidad.titulo}
                </h3>
                <p className="mt-2 text-sm text-[var(--moderno-text-muted)] leading-relaxed">
                  {modalidad.descripcion}
                </p>

                <ModernoButton
                  href={`#${modalidad.id}`}
                  size="sm"
                  className="mt-4 w-full"
                >
                  {modalidad.ctatext}
                </ModernoButton>
              </div>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
};