import React from "react";
import { FadeIn, Reveal, ScrollProgress, SmoothMaskReveal } from "@moderno/motion";
import { ModernoBackground } from "../components/ModernoBackground";
import { ModernoNavbar } from "../components/ModernoNavbar";
import { Hero } from "../components/Hero";
import { EcosystemOverview } from "../components/EcosystemOverview";
import { FeaturedProducts } from "../components/FeaturedProducts";
import { ProductCatalog } from "../components/ProductCatalog";
import { ServicesSection } from "../components/ServicesSection";
import { ModalidadesSection } from "../components/ModalidadesSection";
import { PortfolioSection } from "../components/PortfolioSection";
import { TechnologiesSection } from "../components/TechnologiesSection";
import { BusinessModelSection } from "../components/BusinessModelSection";
import { PhilosophySection } from "../components/PhilosophySection";
import { ProcessSection } from "../components/ProcessSection";
import { RoadmapSection } from "../components/RoadmapSection";
import { ModernoIdSection } from "../components/ModernoIdSection";
import { ContactSection } from "../components/ContactSection";
import { Footer } from "../components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[var(--moderno-background-alt)] text-[var(--moderno-text)]">
      <ScrollProgress />
      <a href="#main-content" className="skip-link">
        Saltar al contenido
      </a>
      <ModernoBackground />
      <ModernoNavbar />

      <main id="main-content" tabIndex={-1} className="relative z-10 outline-none">
        {/* 01 — Hero institucional */}
        <Hero />
        {/* 02 — El ecosistema (5 áreas que filtran el catálogo) */}
        <EcosystemOverview />
        {/* 03 — Productos destacados (reales y disponibles) */}
        <Reveal>
          <FeaturedProducts />
        </Reveal>
        {/* Catálogo completo con búsqueda y filtros */}
        <Reveal>
          <ProductCatalog />
        </Reveal>
        {/* 04 — Qué hacemos */}
        <Reveal>
          <ServicesSection />
        </Reveal>
        {/* 05 — Modalidades de desarrollo */}
        <Reveal>
          <ModalidadesSection />
        </Reveal>
        {/* 06 — Portfolio: productos propios del ecosistema */}
        <Reveal>
          <PortfolioSection />
        </Reveal>
        {/* Modelo comercial: directo, revendedor y white label */}
        <Reveal>
          <BusinessModelSection />
        </Reveal>
        {/* 06 — Tecnologías verificadas */}
        <TechnologiesSection />
        {/* Presentación institucional */}
        <SmoothMaskReveal>
          <PhilosophySection />
        </SmoothMaskReveal>
        {/* 07 — Cómo trabajamos */}
        <ProcessSection />
        {/* 05 — Proyectos en desarrollo (distintos de los disponibles) */}
        <SmoothMaskReveal>
          <RoadmapSection />
        </SmoothMaskReveal>
        {/* 08 — Moderno ID */}
        <ModernoIdSection />
        {/* 09 — Contacto y conversión */}
        <ContactSection />
      </main>

      <FadeIn>
        <Footer />
      </FadeIn>
    </div>
  );
}
