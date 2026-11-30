"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { useModernoMotion } from "@moderno/motion";

interface EcosystemModule {
  id: string;
  name: string;
  /** Posición en porcentaje sobre el lienzo cuadrado (0-100) */
  x: number;
  y: number;
}

const ECOSYSTEM_MODULES: EcosystemModule[] = [
  { id: "access", name: "Moderno Access", x: 50, y: 12 },
  { id: "tracker", name: "Moderno Tracker", x: 84, y: 31 },
  { id: "ai", name: "Moderno AI", x: 84, y: 69 },
  { id: "cloud", name: "Moderno Cloud", x: 50, y: 88 },
  { id: "mercato", name: "Moderno Mercato", x: 16, y: 69 },
  { id: "pay", name: "Moderno Pay", x: 16, y: 31 },
];

export const EcosystemOrbit: React.FC = () => {
  const { prefersReducedMotion, isTouchDevice, disabled } = useModernoMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  const interactive = !prefersReducedMotion && !isTouchDevice && !disabled;
  const animateAmbient = !prefersReducedMotion && !disabled;

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 120, damping: 22 });
  const rotateY = useSpring(rawRotateY, { stiffness: 120, damping: 22 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const scrollScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.97]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    rawRotateX.set((0.5 - ny) * 10);
    rawRotateY.set((nx - 0.5) * 10);
  };

  const handleMouseLeave = () => {
    if (!interactive) return;
    rawRotateX.set(0);
    rawRotateY.set(0);
    setActiveId(null);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mt-10 aspect-square w-full max-w-[380px]"
      style={{ perspective: 1000 }}
    >
      {/* Halo azul profundo de fondo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[14%] rounded-full bg-[#142C46]/50 blur-3xl"
      />

      <motion.div
        style={{
          scale: animateAmbient ? scrollScale : 1,
          rotateX: interactive ? rotateX : 0,
          rotateY: interactive ? rotateY : 0,
          transformStyle: "preserve-3d",
        }}
        className="relative h-full w-full"
      >
        {/* Anillo exterior metálico con rotación lenta */}
        <motion.div
          aria-hidden="true"
          animate={animateAmbient ? { rotate: 360 } : undefined}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          style={{ transform: "translateZ(-20px)" }}
          className="pointer-events-none absolute inset-[6%] rounded-full border border-white/[0.08]"
        />

        {/* Conexiones luminosas entre el núcleo (50,50) y los 6 módulos */}
        <svg
          viewBox="0 0 100 100"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <circle
            cx="50"
            cy="50"
            r="38"
            fill="none"
            stroke="rgba(233,237,242,0.06)"
            strokeWidth="0.35"
          />
          {ECOSYSTEM_MODULES.map((mod) => {
            const isActive = activeId === mod.id;
            return (
              <line
                key={mod.id}
                x1="50"
                y1="50"
                x2={mod.x}
                y2={mod.y}
                stroke={isActive ? "rgba(168, 199, 255, 0.75)" : "rgba(168, 199, 255, 0.16)"}
                strokeWidth={isActive ? "0.65" : "0.35"}
                className="transition-all duration-300"
              />
            );
          })}
        </svg>

        {/* Núcleo central: M de Moderno Tech */}
        <div
          style={{ transform: "translateZ(28px)" }}
          className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl border border-white/[0.18] bg-gradient-to-b from-white/[0.1] via-[#142C46]/60 to-[#0b0f14]/90 shadow-[0_18px_45px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-xl"
        >
          <Image
            src="/logo-mark.png"
            alt="Moderno Tech"
            width={34}
            height={34}
            className="h-8 w-8 object-contain"
          />
        </div>

        {/* 6 módulos interactivos */}
        {ECOSYSTEM_MODULES.map((mod) => {
          const isActive = activeId === mod.id;
          return (
            <button
              key={mod.id}
              type="button"
              onMouseEnter={() => setActiveId(mod.id)}
              onFocus={() => setActiveId(mod.id)}
              onBlur={() => setActiveId(null)}
              onClick={() => setActiveId(isActive ? null : mod.id)}
              style={{
                left: `${mod.x}%`,
                top: `${mod.y}%`,
                transform: "translate(-50%, -50%) translateZ(16px)",
              }}
              className={`moderno-focus absolute flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium tracking-tight backdrop-blur-md transition-all duration-200 ${
                isActive
                  ? "border-[#A8C7FF]/60 bg-[#142C46]/90 text-white shadow-[0_0_20px_rgba(168,199,255,0.28)] scale-105"
                  : "border-white/[0.12] bg-[#0f151d]/80 text-[var(--moderno-text-muted)] hover:border-white/[0.24] hover:text-white"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full transition-colors ${
                  isActive ? "bg-[#A8C7FF]" : "bg-white/40"
                }`}
                aria-hidden="true"
              />
              <span>{mod.name}</span>
            </button>
          );
        })}
      </motion.div>
    </div>
  );
};

