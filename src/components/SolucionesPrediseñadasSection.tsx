import React from "react";
import { Reveal } from "@moderno/motion";

/**
 * Sección de soluciones prediseñadas de Moderno Factory.
 * Muestra los productos propios disponibles con información real y enlaces
 * a sus páginas respectivas. Solo productos con estado "available" en todas
 * las fuentes verificadas.
 *
 * NOTA: No se muestran precios ni catálogos propios. Cada producto conduce a
 * su dominio oficial (access.moderno.com.ar, play.moderno.com.ar, etc.) y
 * la información comercial se consume desde Moderno Pay cuando existe integración
 * aprobada.
 */
const SOLUCIONES_PREDISEÑADAS = [
  {
    id: "access",
    nombre: "Moderno Access",
    subdominio: "access.moderno.com.ar",
    descripcion:
      "Control de acceso inteligente Multi-Tenant para edificios y oficinas corporativas. Administra usuarios, llaveros, registros de entrada/salida y dispositivos.",
    cta: "Conocer / Acceder",
    estado: "available",
    esCTA: true,
  },
  {
    id: "play",
    nombre: "Moderno Play",
    subdominio: "play.moderno.com.ar",
    descripcion:
      "Ecosistema de entretenimiento interactivo y videojuegos de Moderno Tech.",
    cta: "Entrar / Jugar",
    estado: "available",
    esCTA: true,
  },
  {
    id: "hosting",
    nombre: "Hosting Premium",
    subdominio: "hosting.moderno.com.ar / host.moderno.com.ar",
    descripcion:
      "Servidores dedicados, reseller hosting y registro de dominios corporativos.",
    cta: "Contratar / Configurar",
    estado: "available",
    esCTA: true,
  },
  {
    id: "mercatto",
    nombre: "Mercatto",
    subdominio: "mercatto.moderno.com.ar",
    descripcion:
      "Solución integral de comercio digital y tiendas online dentro del ecosistema Moderno Tech.",
    cta: "Entrar a tienda / Conocer",
    estado: "available",
    esCTA: true,
  },
  {
    id: "academy",
    nombre: "Academia Online",
    subdominio: "academy.moderno.com.ar",
    descripcion:
      "Cursos de programación, IA, marketing y desarrollo de habilidades del futuro.",
    cta: "Inscribirse / Ver programa",
    estado: "available",
    esCTA: true,
  },
  {
    id: "pay",
    nombre: "Moderno Pay",
    subdominio: "pay.moderno.com.ar",
    descripcion:
      "Autoridad comercial y financiera central. Planes, precios, suscripciones, facturación.",
    cta: "Ingresar área comercial / Cobrar",
    estado: "available",
    esCTA: true,
  },
];

export const SolucionesPrediseñadasSection: React.FC = () => {
  return (
    <section
      id="soluciones-prediseñadas"
      aria-labelledby="soluciones-prediseñadas-heading"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
    >
      <Reveal>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--moderno-accent-light)]">
              Soluciones prediseñadas
            </p>
            <h2
              id="soluciones-prediseñadas-heading"
              className="mt-4 text-balance text-4xl font-medium leading-[1.04] tracking-[-0.045em] text-[var(--moderno-text)] sm:text-5xl"
            >
              Productos propios disponibles
            </h2>
            <p className="text-pretty text-[15px] font-light leading-relaxed text-[var(--moderno-text-muted)] sm:text-base">
              Contratación de productos propios que ya están desarrollados y disponibles.
              Para servicios a consulta o cotización según el circuito comercial real.
            </p>
          </div>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {SOLUCIONES_PREDISEÑADAS.map((producto) => (
          <div
            key={producto.id}
            className="group border rounded-2xl p-5 transition-all duration-300 border-white/[0.05] hover:border-white/[0.1] hover:bg-white/[0.02] group-active-hover:translate-y-[-2px]"
          >
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 bg-[var(--moderno-accent-light)]/15">
                <span className="text-[var(--moderno-accent-light)] text-xs font-medium">
                  {producto.nombre.split(" ")[0]}
                </span>
              </div>
              <span className="w-1 h-1 rounded-full bg-[var(--moderno-accent-light)] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            </div>

            <h3 className="mt-1 text-xl font-medium tracking-[-0.02em] text-[var(--moderno-text)]">
              {producto.nombre}
            </h3>
            <p className="mt-1 text-sm text-[var(--moderno-text-muted)]">
              {producto.descripcion}
            </p>

            <div className="mt-4 flex gap-2">
              <a
                href={`https://${producto.subdominio}`}
                className="moderno-focus flex-1 rounded border border-white/[0.08] bg-white/[0.03] px-4 py-2 text-sm font-medium text-[var(--moderno-text)] transition-colors hover:text-[var(--moderno-accent-light)] hover:border-white/[0.18]"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ir a {producto.nombre}"
              >
                {producto.cta}
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};