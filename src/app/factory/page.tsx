import React from "react";
import { FadeIn, Reveal, ScrollProgress, SmoothMaskReveal } from "@moderno/motion";
import { ModernoBackground } from "../components/ModernoBackground";
import { ModernoNavbar } from "../components/ModernoNavbar";
import { HeroFactory } from "../components/HeroFactory";
import { ModalidadesSection } from "../components/ModalidadesSection";
import { ServiciosSectionFactory } from "../components/ServiciosSectionFactory";
import { SolucionesPrediseñadasSection } from "../components/SolucionesPrediseñadasSection";
import { TecnologiasFactorySection } from "../components/TecnologiasFactorySection";
import { ProyectosFactorySection } from "../components/ProyectosFactorySection";
import { ProcesoFabricaSection } from "../components/ProcesoFabricaSection";
import { ContactoFactorySection } from "../components/ContactoFactorySection";
import { Footer } from "../components/Footer";

export default function FactoryPage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[var(--moderno-background-alt)] text-[var(--moderno-text)]">
      <ScrollProgress />
      <a href="#main-content" className="skip-link">
        Saltar al contenido
      </a>
      <ModernoNavbar />

      <main id="main-content" tabIndex={-1} className="relative z-10 outline-none">

        {/* 01 — Hero de Factory */}
        <HeroFactory />

        {/* 02 — Modalidades de desarrollo */}
        <ModalidadesSection />

        {/* 03 — Servicios profesionales verificados */}
        <ServiciosSectionFactory />

        {/* 04 — Soluciones prediseñadas (productos disponibles) */}
        <SolucionesPrediseñadasSection />

        {/* 05 — Tecnologías verificadas (stack de fábrica) */}
        <TecnologiasFactorySection />

        {/* 06 — Proyectos reales y autorizados */}
        <ProyectosFactorySection />

        {/* 07 — Proceso de trabajo de la fábrica */}
        <ProcesoFabricaSection />

        {/* 08 — Contacto comercial funcional */}
        <ContactoFactorySection />

      </main>

      <FadeIn>
        <Footer />
      </FadeIn>
    </div>
  );
}