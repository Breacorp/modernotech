import React from "react";
import { ModernoBackground } from "../components/ModernoBackground";
import { ModernoNavbar } from "../components/ModernoNavbar";
import { Hero } from "../components/Hero";
import { EcosystemOverview } from "../components/EcosystemOverview";
import { ProductCatalog } from "../components/ProductCatalog";
import { PhilosophySection } from "../components/PhilosophySection";
import { RoadmapSection } from "../components/RoadmapSection";
import { ModalidadesDesarrollo } from "../components/ModalidadesDesarrollo";
import { Tecnologias } from "../components/Tecnologias";
import { FinalCTA } from "../components/FinalCTA";
import { Footer } from "../components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[var(--moderno-background-alt)] text-[var(--moderno-text)]">
      <a href="#main-content" className="skip-link">
        Saltar al contenido
      </a>
      <ModernoBackground />
      <ModernoNavbar />

      <main id="main-content" tabIndex={-1} className="relative z-10 outline-none">
        <section id="hero">
          <Hero />
        </section>

        <section id="servicios">
          <EcosystemOverview />
        </section>

        <section id="modalidades">
          <ProductCatalog />
        </section>

        <section id="modalidades-desarrollo">
          <ModalidadesDesarrollo />
        </section>

        <section id="tecnologias">
          <Tecnologias />
        </section>

        <section id="portfolio">
          <RoadmapSection />
        </section>

        <section id="contacto">
          <FinalCTA />
        </section>
      </main>

      <Footer />
    </div>
  );
}
