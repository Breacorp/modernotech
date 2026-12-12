import React from "react";
import { Reveal, Stagger, StaggerItem } from "@moderno/motion";
import { PRODUCTS_REGISTRY, getProductArea } from "../data/products";
import { ModernoBadge } from "./ModernoBadge";
import { ProductIcon } from "./ProductIcon";
import { AreaLink } from "./AreaLink";
import type { ProductItem } from "../types/products";

/**
 * Productos destacados: selección editorial de productos reales y disponibles.
 * Fuente única de verdad: PRODUCTS_REGISTRY (solo estado AVAILABLE).
 * Los beneficios se derivan de la descripción verificada de cada producto;
 * no se incluyen capturas ni estadísticas porque no hay material público.
 */
const FEATURED_IDS = ["access", "cloud", "play", "air-gesture", "pay", "mercatto"];

const BENEFITS: Record<string, { benefit: string; features: string[] }> = {
  access: {
    benefit: "Control y administración de accesos, sin estar en el lugar.",
    features: [
      "Gestión de accesos, usuarios y dispositivos",
      "Administración remota para consorcios y organizaciones",
    ],
  },
  cloud: {
    benefit: "Tus archivos y copias de seguridad, desde cualquier dispositivo.",
    features: [
      "Archivos, copias de seguridad y espacios compartidos",
      "Acceso desde cualquier dispositivo",
    ],
  },
  play: {
    benefit: "Entretenimiento en el navegador, sin instalaciones pesadas.",
    features: [
      "Transmisión optimizada y servidores locales",
      "Acceso directo desde el navegador",
    ],
  },
  "air-gesture": {
    benefit: "Interactuá con tu equipo sin tocarlo.",
    features: [
      "Control gestual con las manos",
      "Interacción espacial dentro del ecosistema Moderno",
    ],
  },
  pay: {
    benefit: "Pagos conectados con el resto del ecosistema.",
    features: [
      "Cobros y suscripciones digitales",
      "Infraestructura de pagos para productos y servicios",
    ],
  },
  mercatto: {
    benefit: "Comercio digital integrado a tu cuenta Moderno.",
    features: [
      "Catálogo, pedidos y checkout",
      "Integración con Moderno ID",
    ],
  },
};

const featuredProducts: ProductItem[] = FEATURED_IDS.flatMap((id) => {
  const product = PRODUCTS_REGISTRY.find(
    (item) => item.id === id && item.status === "AVAILABLE"
  );
  return product ? [product] : [];
});

const ArrowIcon: React.FC<{ className?: string }> = ({ className = "h-4 w-4" }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.75}
      d="M7 17 17 7M9 7h8v8"
    />
  </svg>
);

const ProductPanel: React.FC<{ product: ProductItem; large?: boolean }> = ({
  product,
  large = false,
}) => {
  const area = getProductArea(product.area);
  const content = BENEFITS[product.id];

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.075] bg-white/[0.02] transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.18] hover:bg-white/[0.04] hover:shadow-[0_20px_50px_-16px_rgba(20,44,70,0.55)] ${
        large ? "lg:flex-row" : ""
      }`}
    >
      {/* Panel visual abstracto: identidad del producto, sin capturas simuladas */}
      <div
        aria-hidden="true"
        className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#142C46]/70 via-white/[0.03] to-transparent ${
          large ? "min-h-56 lg:min-h-0 lg:w-[42%]" : "min-h-44"
        }`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_38%,rgba(76,141,255,0.22),transparent_70%)]" />
        <span
          className={`relative flex items-center justify-center rounded-3xl border border-white/[0.14] bg-[#0f151d]/80 text-[var(--moderno-accent-light)] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-md transition-transform duration-300 group-hover:scale-105 ${
            large ? "h-24 w-24" : "h-16 w-16"
          }`}
        >
          <ProductIcon name={product.icon} className={large ? "h-10 w-10" : "h-7 w-7"} />
        </span>
      </div>

      <div className={`flex flex-1 flex-col p-6 sm:p-8 ${large ? "lg:justify-center" : ""}`}>
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--moderno-accent-light)]">
            {area?.label}
          </p>
          <ModernoBadge status={product.status} size="sm" />
        </div>

        <h3
          className={`mt-3 font-medium tracking-[-0.03em] text-[var(--moderno-text)] ${
            large ? "text-3xl sm:text-4xl" : "text-2xl"
          }`}
        >
          {product.name}
        </h3>
        <p className="mt-1.5 text-sm font-light text-[var(--moderno-text-subtle)]">
          {product.tagline}
        </p>

        {content && (
          <>
            <p className="mt-4 text-pretty text-[15px] font-light leading-relaxed text-[var(--moderno-text-muted)]">
              {content.benefit}
            </p>
            <ul className="mt-4 space-y-2">
              {content.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm font-light text-[var(--moderno-text-muted)]"
                >
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--moderno-accent-light)]"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </>
        )}

        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/[0.06] pt-5">
          <a
            href={product.url}
            target="_blank"
            rel="noopener noreferrer"
            className="moderno-focus inline-flex items-center gap-1.5 rounded text-sm font-medium text-[var(--moderno-text)] transition-colors hover:text-[var(--moderno-accent-light)]"
            aria-label={`Abrir ${product.name}`}
          >
            Abrir producto
            <ArrowIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            <span className="sr-only"> (abre en una nueva pestaña)</span>
          </a>
          <AreaLink
            area={product.area}
            className="moderno-focus rounded text-[13px] font-light text-[var(--moderno-text-subtle)] underline-offset-4 transition-colors hover:text-[var(--moderno-text)] hover:underline"
          >
            Ver en el catálogo
          </AreaLink>
        </div>
      </div>
    </article>
  );
};

export const FeaturedProducts: React.FC = () => {
  const [first, ...rest] = featuredProducts;

  return (
    <section
      id="destacados"
      aria-labelledby="featured-heading"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-24 border-t border-white/[0.06] px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
    >
      <Reveal>
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--moderno-accent-light)]">
            Productos destacados
          </p>
          <h2
            id="featured-heading"
            className="mt-4 text-balance text-4xl font-medium leading-[1.04] tracking-[-0.045em] text-[var(--moderno-text)] sm:text-5xl"
          >
            Tecnología que ya funciona.
          </h2>
          <p className="mt-5 text-pretty text-[15px] font-light leading-relaxed text-[var(--moderno-text-muted)] sm:text-base">
            Productos reales del ecosistema, disponibles hoy. El resto podés
            explorarlo en el catálogo completo.
          </p>
        </div>
      </Reveal>

      {first && (
        <Reveal className="mt-12">
          <ProductPanel product={first} large />
        </Reveal>
      )}

      <Stagger className="mt-5 grid gap-5 md:grid-cols-2">
        {rest.map((product, index) => (
          <StaggerItem
            key={product.id}
            className={`h-full ${index === rest.length - 1 ? "md:col-span-2" : ""}`}
          >
            <ProductPanel product={product} />
          </StaggerItem>
        ))}
      </Stagger>

      <Reveal className="mt-10 text-center">
        <a
          href="#productos"
          className="moderno-focus inline-flex items-center gap-1.5 rounded text-sm font-medium text-[var(--moderno-text-muted)] transition-colors hover:text-[var(--moderno-text)]"
        >
          Ver el catálogo completo
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.75}
              d="M12 5v14m0 0-6-6m6 6 6-6"
            />
          </svg>
        </a>
      </Reveal>
    </section>
  );
};
