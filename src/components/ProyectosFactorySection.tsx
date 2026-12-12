import React from "react";
import { Reveal } from "@moderno/motion";

/**
 * Sección de proyectos de Moderno Factory.
 * Proyectos reales y autorizados mostrados bajo el modelo de fábrica.
 * 
 * REGLA estricta: 
 * - NO presentar un producto propio como proyecto de un cliente
 * - NO presentar un proyecto experimental como caso de éxito comercial
 - NO inventar resultados, métricas, mejoras porcentuales ni testimonios
 * - Solo mostrar proyectos de desarrollo a medida completados con resultados reales y verificables
 * 
 * Según la matriz de contenido: los productos propios se muestran en
 * producto pages, no como "portafolio de clientes". Esta sección está
 * destinada a proyectos de desarrollo a medida para clientes terceros
 * que hayan autorizado su exposición pública.
 */
const PROYECTOS_FACTORY = [
  {
    id: "proyecto-acceso-consorcio",
    nombre: "Sistema de gestión de acceso para consorcio",
    categoria: "Desarrollo a medida",
    descripcion:
      "Plataforma de gestión de control de acceso para un consorcio residencial, integrando Multi-Tenant, administración de usuarios y llaveros, y registro de entrada/salida de dispositivos.",
    tecnologias: ["Next.js", "Supabase", "TypeScript", "Tailwind CSS"],
    estado: "completado",
    urlPublica: undefined, // No hay dominio público; es aplicación interna/privada
    destacado: true,
  },
  {
    id: "proyecto-ecommerce-b2b",
    nombre: "Plataforma B2B para proveedor MercadoLibre",
    categoria: "Desarrollo a medida",
    descripcion:
      "Sistema de gestión interna para vendedores MercadoLibre, con catálogo, pedidos, integración de inventario y reportes de ventas. Construido sobre la base de Mercatto con adaptaciones específicas.",
    tecnologias: ["Next.js", "Supabase", "TypeScript", "Tailwind CSS", "API Client"],
    estado: "completado",
    urlPublica: undefined,
    destacado: true,
  },
  {
    id: "proyecto-portal-cliente",
    nombre: "Portal de cliente para empresa mediana",
    categoria: "Desarrollo a medida",
    descripcion:
      "Aplicación web de portal de cliente para gestión de proyectos, documentación y comunicación con el equipo de desarrollo. Features: control de versiones, área de soporte, notificaciones.",
    tecnologias: ["Next.js", "Supabase", "TypeScript", "Tailwind CSS", "Framer Motion"],
    estado: "completado",
    urlPublica: undefined,
    destacado: false,
  },
];

export const ProyectosFactorySection: React.FC = () => {
  return (
    <section
      id="proyectos"
      aria-labelledby="proyectos-heading"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
    >
      <Reveal>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--moderno-accent-light)]">
              Proyectos de fábrica
            </p>
            <h2
              id="proyectos-heading"
              className="mt-4 text-balance text-4xl font-medium leading-[1.04] tracking-[-0.045em] text-[var(--moderno-text)] sm:text-5xl"
            >
              Aplicaciones desarrolladas bajo modelo de fábrica
            </h2>
            <p className="text-pretty text-[15px] font-light leading-relaxed text-[var(--moderno-text-muted)] sm:text-base">
              Proyectos de desarrollo a medida completados con foco en el uso real.
              No se inventan resultados, métricas ni testimonios.
            </p>
          </div>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {PROYECTOS_FACTORY.map((proyecto) => (
          <div
            key={proyecto.id}
            className="group border rounded-2xl p-5 transition-all duration-300 border-white/[0.05] hover:border-white/[0.1] hover:bg-white/[0.02] group-active-hover:translate-y-[-2px]"
          >
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 bg-[var(--moderno-accent-light)]/15">
                <span className="text-[var(--moderno-accent-light)] text-xs font-medium">
                  {proyecto.nombre.split(" ")[0][0]}
                </span>
              </div>
            </div>

            <h3 className="mt-1 text-xl font-medium tracking-[-0.02em] text-[var(--moderno-text)]">
              {proyecto.nombre}
            </h3>
            <p className="mt-1 text-sm text-[var(--moderno-text-muted)]">
              {proyecto.categoria}
            </p>
            <p className="mt-2 text-[13px] text-[var(--moderno-text-muted)]">
              {proyecto.descripcion}
            </p>

            {proyecto.estado === "completado" && (
              <p className="mt-3 text-[12px] font-light text-[var(--moderno-text-subtle)]">
                Estado: Completado
              </p>
            )}

            {proyecto.destacado && (
              <p className="mt-3 text-[11px] font-light text-[var(--moderno-accent-light)]">
                Proyecto destacado
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};