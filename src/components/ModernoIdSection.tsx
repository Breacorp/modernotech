"use client";

import React from "react";
import Image from "next/image";
import { Reveal } from "@moderno/motion";
import { useModernoAuth } from "../hooks/useModernoAuth";
import { ModernoButton } from "./ModernoButton";
import { CATALOG_PRODUCTS } from "../data/products";

const PRINCIPLES = [
  {
    title: "Una sola identidad",
    description:
      "Ingresás una vez y accedés a los productos del ecosistema con tu cuenta Moderno.",
  },
  {
    title: "Permisos por producto",
    description:
      "Cada plataforma mantiene sus propios planes, suscripciones y datos. Tener cuenta no habilita todo: habilita lo que contratás.",
  },
  {
    title: "Sesión compartida y segura",
    description:
      "La identidad se resuelve de forma centralizada para todos los subdominios de moderno.com.ar.",
  },
];

export const ModernoIdSection: React.FC = () => {
  const { isAuthenticated } = useModernoAuth();
  const connectedProducts = CATALOG_PRODUCTS.slice(0, 6);

  return (
    <section
      id="moderno-id"
      aria-labelledby="moderno-id-heading"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-24 border-t border-white/[0.06] px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
    >
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--moderno-accent-light)]">
              Moderno ID
            </p>
            <h2
              id="moderno-id-heading"
              className="mt-4 text-balance text-4xl font-medium leading-[1.04] tracking-[-0.045em] text-[var(--moderno-text)] sm:text-5xl"
            >
              Una identidad.{" "}
              <span className="text-[var(--moderno-accent-light)]">
                Todo el ecosistema.
              </span>
            </h2>
            <p className="mt-5 max-w-lg text-pretty text-[15px] font-light leading-relaxed text-[var(--moderno-text-muted)] sm:text-base">
              Moderno ID conecta la experiencia de los productos: una misma
              cuenta para ingresar, con los permisos, planes y datos de cada
              plataforma siempre separados.
            </p>

            <ul className="mt-8 space-y-5">
              {PRINCIPLES.map((principle) => (
                <li key={principle.title} className="flex items-start gap-3">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--moderno-accent-light)]"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-[15px] font-medium tracking-[-0.015em] text-[var(--moderno-text)]">
                      {principle.title}
                    </h3>
                    <p className="mt-1 max-w-md text-sm font-light leading-relaxed text-[var(--moderno-text-muted)]">
                      {principle.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <ModernoButton
                href={isAuthenticated ? "/cuenta" : "/registro"}
                size="lg"
              >
                {isAuthenticated ? "Ir a mi cuenta" : "Crear cuenta"}
              </ModernoButton>
              {!isAuthenticated && (
                <ModernoButton href="/login" variant="secondary" size="lg">
                  Ingresar
                </ModernoButton>
              )}
            </div>
          </div>
        </Reveal>

        {/* Diagrama de conexión Moderno ID ↔ productos (ilustrativo, no una captura) */}
        <Reveal delay={0.1}>
          <div
            className="relative mx-auto w-full max-w-md rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-8"
            aria-hidden="true"
          >
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-3 rounded-2xl border border-[var(--moderno-accent)]/35 bg-[#0f151d]/90 px-5 py-3.5 shadow-[0_0_36px_rgba(76,141,255,0.18)]">
                <Image
                  src="/logo-mark.png"
                  alt=""
                  width={30}
                  height={30}
                  className="h-[30px] w-[30px] rounded-full object-contain"
                />
                <div>
                  <p className="text-sm font-semibold tracking-[-0.01em] text-[var(--moderno-text)]">
                    Moderno ID
                  </p>
                  <p className="text-[11px] font-light text-[var(--moderno-text-subtle)]">
                    id.moderno.com.ar
                  </p>
                </div>
              </div>

              <div className="h-8 w-px bg-gradient-to-b from-[var(--moderno-accent)]/50 to-white/[0.08]" />
            </div>

            <ul className="grid grid-cols-2 gap-2.5">
              {connectedProducts.map((product) => (
                <li
                  key={product.id}
                  className="flex items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3.5 py-2.5 text-[13px] font-light text-[var(--moderno-text-muted)]"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--moderno-accent-light)]" />
                  <span className="truncate">{product.name}</span>
                </li>
              ))}
            </ul>

            <p className="mt-5 text-center text-xs font-light text-[var(--moderno-text-subtle)]">
              Productos disponibles que comparten tu identidad Moderno
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
