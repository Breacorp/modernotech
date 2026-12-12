import React from "react";
import { ModernoButton } from "./ModernoButton";

const TECNOLOGIAS = [
  { nombre: "TypeScript", categoria: "Lenguaje", icono: "ts" },
  { nombre: "Next.js 19", categoria: "Framework", icono: "next" },
  { nombre: "React 19.2", categoria: "UI", icono: "react" },
  { nombre: "Tailwind CSS", categoria: "Estilizado", icono: "tailwind" },
  { nombre: "Supabase", categoria: "Base de datos", icono: "supabase" },
  { nombre: "Vercel", categoria: "Despliegue", icono: "vercel" },
  { nombre: "ESLint", categoria: "Linting", icono: "eslint" },
  { nombre: "PostCSS", categoria: "Procesamiento CSS", icono: "postcss" },
];

const categoryColors: Record<string, string> = {
  TypeScript: "var(--moderno-primary)",
  Next.js: "var(--moderno-primary)",
  React: "var(--moderno-primary)",
  Tailwind: "var(--moderno-primary)",
  Supabase: "var(--moderno-accent)",
  Vercel: "var(--moderno-accent)",
  ESLint: "var(--moderno-text-muted)",
  PostCSS: "var(--moderno-text-muted)",
};

export const Tecnologias: React.FC = () => {
  return (
    <section className="py-20 bg-[var(--moderno-background)] text-[var(--moderno-text)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-[var(--moderno-text-muted)]">
            Pila tecnológica
          </p>
          <h2 className="mt-3 text-4xl font-medium leading-[1.04] tracking-[-0.045em] sm:text-5xl">
            Tecnologías que utilizamos
          </h2>
          <p className="mt-6 text-base font-light leading-relaxed text-[var(--moderno-text-muted)] sm:text-lg">
            Utilizamos una pila tecnológica coherente en todo el ecosistema Moderno,
              diseñada para rendimiento, escalabilidad y mantenimiento a largo plazo.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {TECNOLOGIAS.map((tech) => (
            <div
              key={tech.nombre}
              className="p-4 bg-[var(--moderno-surface-card)] border border-[var(--moderno-border)] rounded-xl text-center transition-all hover:border-[var(--primary)]/30"
            >
              <div className="h-10 w-10 rounded-xl mx-auto mb-3 flex items-center justify-center">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  strokeCurrentColor
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 5v14m0 0-6-6m6 6 6-6"
                  />
                </svg>
              </div>

              <h3 className="text-xs font-medium tracking-[-0.02em] text-[var(--moderno-text)]">{tech.nombre}</h3>
              <p className="mt-1 text-xs text-[var(--moderno-text-muted)]">{tech.categoria}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};