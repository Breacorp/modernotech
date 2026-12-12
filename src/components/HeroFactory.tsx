import React from "react";
import {
  AmbientBackground,
  FadeIn,
  MagneticButton,
  ParallaxLayer,
  Reveal,
  TextReveal,
} from "@moderno/motion";
import { ModernoButton } from "./ModernoButton";
import { HeroVisual } from "./HeroVisual";

export const HeroFactory: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative z-10 mx-auto max-w-6xl px-5 pb-20 pt-32 sm:px-8 sm:pt-36 lg:px-10 lg:pb-28 lg:pt-40"
    >
      <AmbientBackground />
      <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.08fr)_minmax(360px,0.92fr)] lg:gap-12">
        <div className="max-w-2xl">
          <TextReveal immediate>
            <h1 className="text-balance text-5xl font-medium leading-[0.98] tracking-[-0.055em] text-[var(--moderno-text)] sm:text-6xl lg:text-7xl">
              Desarrollo de software{" "}
              <span className="text-[var(--moderno-accent-light)]">
                a medida y soluciones tecnológicas
              </span>
            </h1>
          </TextReveal>

          <Reveal immediate delay={0.1} duration="emphasis">
            <p className="mt-7 max-w-xl text-pretty text-base font-light leading-relaxed text-[var(--moderno-text-muted)] sm:text-lg">
              Transformamos ideas en productos digitales con arquitectura moderna,
              escalable y mantenible. Diseñamos, desenvolvemos y operamos cada
              solución bajo el modelo de fábrica Moderno Tech.
            </p>
          </Reveal>

          <Reveal immediate delay={0.2} duration="standard">
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <MagneticButton strength={0.32}>
                <ModernoButton
                  href="#contacto"
                  size="lg"
                  icon={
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
                  }
                >
                  Conversar sobre tu proyecto
                </ModernoButton>
              </MagneticButton>
              <ModernoButton href="#cotizacion" variant="secondary" size="lg">
                Solicitar cotización
              </ModernoButton>
            </div>
          </Reveal>

          <Reveal immediate delay={0.28} duration="standard">
            <ul className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-light text-[var(--moderno-text-subtle)]">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--moderno-accent-light)]" aria-hidden="true" />
                Desarrollo a medida
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--moderno-accent-light)]" aria-hidden="true" />
                Desarrollo híbrido
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--moderno-accent-light)]" aria-hidden="true" />
                Soluciones prediseñadas
              </li>
            </ul>
          </Reveal>
        </div>

        <ParallaxLayer speed={0.08}>
          <FadeIn immediate delay={0.18} duration="section">
            <HeroVisual />
          </FadeIn>
        </ParallaxLayer>
      </div>
    </section>
  );
};