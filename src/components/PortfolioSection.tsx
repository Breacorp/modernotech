import React from "react";
import { CATALOG_PRODUCTS } from "../data/products";
import { Reveal, Stagger, StaggerItem } from "@moderno/motion";
import { ProductIcon } from "./ProductIcon";

interface PortfolioProduct {
  id: string;
  name: string;
  tagline: string;
  description: string;
  area: string;
  status: string;
  url: string;
  icon: string;
  order: number;
}

/** Filtra solo los productos DISPONIBLES del registro principal. */
const AVAILABLE_PRODUCTS: PortfolioProduct[] = CATALOG_PRODUCTS.map(
  (p): PortfolioProduct => ({
    id: p.id,
    name: p.name,
    tagline: p.tagline,
    description: p.description,
    area: p.area,
    status: p.status,
    url: p.url,
    icon: p.icon,
    order: p.order,
  })
);

/** Agrupa por categoría para la presentación. */
const GROUPED_BY_AREA = {
  business: {
    label: "Negocio y Comercio",
    products: [] as PortfolioProduct[],
  },
  security: {
    label: "Seguridad",
    products: [] as PortfolioProduct[],
  },
  ai: {
    label: "Inteligencia Artificial",
    products: [] as PortfolioProduct[],
  },
  cloud: {
    label: "Cloud y Entretenimiento",
    products: [] as PortfolioProduct[],
  },
  productivity: {
    label: "Productividad",
    products: [] as PortfolioProduct[],
  },
};

/** Asigna productos a áreas. */
type GroupedAreas = {
  business: PortfolioProduct[];
  security: PortfolioProduct[];
  ai: PortfolioProduct[];
  cloud: PortfolioProduct[];
  productivity: PortfolioProduct[];
};
for (const prod of AVAILABLE_PRODUCTS) {
  switch (prod.area) {
    case "business":
      GROUPED_BY_AREA.business.products.push(prod);
      break;
    case "security":
      GROUPED_BY_AREA.security.products.push(prod);
      break;
    case "ai":
      GROUPED_BY_AREA.ai.products.push(prod);
      break;
    case "cloud":
      GROUPED_BY_AREA.cloud.products.push(prod);
      break;
    case "productivity":
      GROUPED_BY_AREA.productivity.products.push(prod);
      break;
  }
}

/* Ajustar labels de categoría para mostrar */
;(GROUPED_BY_AREA.business as any).products = AVAILABLE_PRODUCTS.filter(
  (p) => p.area === "business"
);
;(GROUPED_BY_AREA.security as any).products = AVAILABLE_PRODUCTS.filter(
  (p) => p.area === "security"
);
;(GROUPED_BY_AREA.ai as any).products = AVAILABLE_PRODUCTS.filter(
  (p) => p.area === "ai"
);
;(GROUPED_BY_AREA.cloud as any).products = AVAILABLE_PRODUCTS.filter(
  (p) => p.area === "cloud"
);
;(GROUPED_BY_AREA.productivity as any).products = AVAILABLE_PRODUCTS.filter(
  (p) => p.area === "productivity"
)

export const PortfolioSection: React.FC = () => {
  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
    >
      <Reveal>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--moderno-accent-light)]">
              Portfolio
            </p>
            <h2
              id="portfolio-heading"
              className="mt-4 text-balance text-4xl font-medium leading-[1.04] tracking-[-0.045em] text-[var(--moderno-text)] sm:text-5xl"
            >
              Nuestras plataformas
            </h2>
            <p className="mt-4 text-pretty text-[15px] font-light leading-relaxed text-[var(--moderno-text-muted)] sm:text-base">
              Seis plataformas del ecosistema Moderno Tech, diseñadas para
                resolver diferentes necesidades organizacionales.
            </p>
          </div>
        </div>
      </Reveal>

      <Stagger className="mt-14 grid gap-5 sm:grid-cols-2">
        {AVAILABLE_PRODUCTS.map((product) => (
          <StaggerItem
            key={product.id}
            className="h-full flex flex-col rounded-2xl border border-white/[0.075] bg-white/[0.02] p-6 transition-all duration-300 hover:border-white/[0.18] hover:bg-white/[0.04]"
          >
            <ProductIcon
              name={product.icon}
              className="h-8 w-8 mb-4 self-center"
            />
            <h3 className="text-xl font-medium tracking-[-0.025em] text-[var(--moderno-text)]">{product.name}</h3>
            <p className="mt-1 text-sm text-[var(--moderno-accent-light)]">{product.tagline}</p>
            <p className="mt-2 text-sm font-light leading-relaxed text-[var(--moderno-text-muted)]">{product.description}</p>
            <a
              href={product.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 rounded border-t border-white/[0.06] pt-2 text-sm font-medium text-[var(--moderno-text)] transition-colors hover:text-[var(--moderno-accent-light)]"
              aria-label={`Conocer ${product.name}`}
            >
              Acceder a {product.name}
            </a>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
};