import React from "react";
import { ParallaxLayer, Reveal, Stagger, StaggerItem } from "@moderno/motion";
import { CATALOG_PRODUCTS, PRODUCT_AREAS } from "../data/products";
import { EcosystemOrbit } from "./EcosystemOrbit";
import { ProductIcon } from "./ProductIcon";
import { AreaLink } from "./AreaLink";

export const EcosystemOverview: React.FC = () => {
  return (
    <section
      id="ecosistema"
      aria-labelledby="ecosystem-overview-heading"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <ParallaxLayer speed={0.06}>
            <Reveal>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--moderno-accent-light)]">
                El ecosistema
              </p>
              <h2
                id="ecosystem-overview-heading"
                className="mt-4 text-balance text-4xl font-medium leading-[1.04] tracking-[-0.045em] text-[var(--moderno-text)] sm:text-5xl"
              >
                Un ecosistema.
                <br />
                Múltiples posibilidades.
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-5 max-w-md text-pretty text-[15px] font-light leading-relaxed text-[var(--moderno-text-muted)] sm:text-base">
                Cinco áreas conectadas por una misma identidad y un mismo
                estándar de calidad. Tocá un área para ver sus productos
                disponibles en el catálogo.
              </p>
            </Reveal>
            <EcosystemOrbit />
          </ParallaxLayer>
        </div>

        <Stagger>
          <div className="border-t border-white/[0.07]" role="list">
            {PRODUCT_AREAS.map((area, index) => {
              const availableCount = CATALOG_PRODUCTS.filter(
                (product) => product.area === area.id
              ).length;

              return (
                <StaggerItem key={area.id}>
                  <li>
                    <AreaLink
                      area={area.id}
                      className="moderno-focus group grid grid-cols-[auto_1fr] items-start gap-4 rounded-xl border-b border-white/[0.07] px-2 py-6 transition-colors hover:bg-white/[0.02] sm:grid-cols-[auto_1fr_auto_auto] sm:items-center sm:gap-6 sm:py-7"
                      ariaLabel={`Ver productos de ${area.label} en el catálogo`}
                    >
                      <span
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] text-[var(--moderno-accent-light)] transition-transform duration-300 group-hover:scale-105"
                        aria-hidden="true"
                      >
                        <ProductIcon name={area.icon} className="h-[18px] w-[18px]" />
                      </span>

                      <span>
                        <span className="block text-lg font-medium tracking-[-0.02em] text-[var(--moderno-text)]">
                          {area.label}
                        </span>
                        <span className="mt-1 block text-sm font-light leading-relaxed text-[var(--moderno-text-muted)]">
                          {area.description}
                        </span>
                      </span>

                      <span className="col-start-2 text-xs font-light text-[var(--moderno-text-subtle)] sm:col-start-auto sm:text-right">
                        {availableCount}{" "}
                        {availableCount === 1 ? "producto disponible" : "productos disponibles"}
                      </span>

                      <span className="hidden items-center gap-2 sm:flex">
                        <span
                          className="text-xs font-light tabular-nums text-[var(--moderno-text-subtle)]"
                          aria-hidden="true"
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <svg
                          className="h-4 w-4 text-[var(--moderno-text-subtle)] transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-[var(--moderno-accent-light)]"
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
                      </span>
                    </AreaLink>
                  </li>
                </StaggerItem>
              );
            })}
          </div>
        </Stagger>
      </div>
    </section>
  );
};
