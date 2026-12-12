import React from "react";
import { Reveal, Stagger, StaggerItem } from "@moderno/motion";

const PASOS_FABRICA = [
  {
    number: "01",
    title: "Atención y análisis",
    description:
      "Comprendemos el problema, las necesidades y los objetivos mediante relevamiento técnico y definición de alcance. Primer contacto y diagnóstico de la situación actual.",
  },
  {
    number: "02",
    title: "Cotización y acuerdo comercial",
    description:
      "Desarrollo de propuesta técnica y cotización según el circuito comercial real. Para servicios a medida, consulta a través del formulario con preselección de tipo de proyecto. Sin iniciar cobros ni modificar operaciones financieras hasta firma de contrato.",
  },
  {
    number: "03",
    title: "Diseño y arquitectura",
    description:
      "Definimos la solución técnica y la experiencia de usuario sobre una base sólida y escalable. Elecciones de pila tecnológica (Next.js, Supabase, TypeScript), diagramación de flujos y definiciones de entidades.",
  },
  {
    number: "04",
    title: "Desarrollo e implementación",
    description:
      "Construimos, integramos y probamos cada pieza con foco en el uso real. Entregas iterativas cuando corresponde, sobre la base técnica del ecosistema Moderno (Next.js, Supabase, APIs, integraciones).",
  },
  {
    number: "05",
    title: "Pruebas y validación",
    description:
      "Ejecución de pruebas funcionales, validación de requisitos y corrección de incidencias detectadas. Revisión de seguridad y rendimiento antes de entrega.",
  },
  {
    number: "06",
    title: "Despliegue y puesta en producción",
    description:
      "Publicación en el entorno correspondiente (Vercel, Supabase central, etc.). Configuración de dominios, certificados y entorno de producción. Cada producto opera en su propio esquema PostgreSQL dentro de la instancia central.",
  },
  {
    number: "07",
    title: "Formación y documentación",
    description:
      "Entrega de documentación operativa y formación al personal del cliente si corresponde. Manuales de uso, guías de mantenimiento y guías de actualización.",
  },
  {
    number: "08",
    title: "Seguimiento post-entrega",
    description:
      "Programa de acompañamiento y detección de incidencias post-entrega. Programa de mantenimiento y nuevas funcionalidades a medida que el proyecto crece. Validación de que cada producto opera en su esquema aislado (`access`, `cloud`, `pay`, `factory`, `builder`).",
  },
];

export const ProcesoFabricaSection: React.FC = () => {
  return (
    <section
      id="proceso"
      aria-labelledby="proceso-heading"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
    >
      <Reveal>
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--moderno-accent-light)]">
            Cómo trabajamos
          </p>
          <h2
            id="proceso-heading"
            className="mt-4 text-balance text-4xl font-medium leading-[1.04] tracking-[-0.045em] text-[var(--moderno-text)] sm:text-5xl"
          >
            Un método claro, de principio a fin
          </h2>
        </div>
      </Reveal>

      <Stagger className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
        {PASOS_FABRICA.map((paso) => (
          <StaggerItem key={paso.number}>
            <li>
              <span
                className="relative z-10 block h-[11px] w-[11px] rounded-full border border-[var(--moderno-accent)]/60 bg-[var(--moderno-background-alt)]"
                aria-hidden="true"
              />
              <p className="mt-5 text-xs font-medium tabular-nums text-[var(--moderno-accent-light)]">
                {paso.number}
              </p>
              <h3 className="mt-2 text-lg font-medium tracking-[-0.02em] text-[var(--moderno-text)]">
                {paso.title}
              </h3>
              <p className="mt-2 text-sm font-light leading-relaxed text-[var(--moderno-text-muted)]">
                {paso.description}
              </p>
            </li>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
};