"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { useModernoMotion } from "@moderno/motion";

export const HeroVisual: React.FC = () => {
  const { prefersReducedMotion, isTouchDevice, disabled } = useModernoMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const interactive = !prefersReducedMotion && !isTouchDevice && !disabled;
  const animateAmbient = !prefersReducedMotion && !disabled;

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawGlowX = useMotionValue(50);
  const rawGlowY = useMotionValue(35);

  const rotateX = useSpring(rawRotateX, { stiffness: 120, damping: 22 });
  const rotateY = useSpring(rawRotateY, { stiffness: 120, damping: 22 });
  const glowX = useSpring(rawGlowX, { stiffness: 140, damping: 24 });
  const glowY = useSpring(rawGlowY, { stiffness: 140, damping: 24 });

  const specularGradient = useMotionTemplate`radial-gradient(280px circle at ${glowX}% ${glowY}%, rgba(168, 199, 255, 0.22), rgba(20, 44, 70, 0.12) 45%, transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;

    rawRotateX.set((0.5 - ny) * 12);
    rawRotateY.set((nx - 0.5) * 12);
    rawGlowX.set(nx * 100);
    rawGlowY.set(ny * 100);
  };

  const handleMouseLeave = () => {
    if (!interactive) return;
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawGlowX.set(50);
    rawGlowY.set(35);
  };

  const nodes = [
    { cx: 200, cy: 56 },
    { cx: 336, cy: 155 },
    { cx: 284, cy: 316 },
    { cx: 116, cy: 316 },
    { cx: 64, cy: 155 },
  ];

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto aspect-square w-full max-w-[500px]"
      style={{ perspective: 1100 }}
      aria-hidden="true"
    >
      {/* Iluminación azul profunda de fondo */}
      <div className="pointer-events-none absolute inset-[12%] rounded-full bg-[#142C46]/55 blur-3xl" />

      <motion.div
        style={{
          rotateX: interactive ? rotateX : 0,
          rotateY: interactive ? rotateY : 0,
          transformStyle: "preserve-3d",
        }}
        className="relative h-full w-full"
      >
        {/* Capa trasera: anillo metálico exterior con rotación lenta */}
        <motion.div
          animate={animateAmbient ? { rotate: 360 } : undefined}
          transition={{ duration: 54, repeat: Infinity, ease: "linear" }}
          style={{ transform: "translateZ(-28px)" }}
          className="absolute inset-[7%] rounded-full border border-white/[0.08] bg-gradient-to-br from-white/[0.04] via-transparent to-[#142C46]/30"
        >
          <div className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#A8C7FF]/70 shadow-[0_0_12px_rgba(168,199,255,0.6)]" />
        </motion.div>

        {/* Capa media: placa octogonal de vidrio esmerilado y marco metálico */}
        <div
          style={{ transform: "translateZ(0px)" }}
          className="absolute inset-[14%] rounded-[2.25rem] border border-white/[0.12] bg-gradient-to-br from-white/[0.06] via-[#142C46]/25 to-[#0b0f14]/60 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl"
        >
          {/* Reflejo especular dinámico según cursor */}
          <motion.div
            style={{ background: specularGradient }}
            className="pointer-events-none absolute inset-0 rounded-[2.25rem]"
          />

          {/* Retícula de precisión y nodos */}
          <svg
            viewBox="0 0 400 400"
            className="absolute inset-0 h-full w-full"
            fill="none"
          >
            <defs>
              <linearGradient id="moderno-prism" x1="60" y1="40" x2="340" y2="360">
                <stop offset="0" stopColor="#E9EDF2" stopOpacity="0.45" />
                <stop offset="0.5" stopColor="#A8C7FF" stopOpacity="0.22" />
                <stop offset="1" stopColor="#142C46" stopOpacity="0.05" />
              </linearGradient>
            </defs>

            <polygon
              points="200,56 336,155 284,316 116,316 64,155"
              stroke="url(#moderno-prism)"
              strokeWidth="1.15"
              fill="rgba(20, 44, 70, 0.14)"
            />

            <circle
              cx="200"
              cy="200"
              r="110"
              stroke="rgba(233, 237, 242, 0.08)"
              strokeWidth="1"
            />

            {nodes.map((node) => (
              <g key={`${node.cx}-${node.cy}`}>
                <line
                  x1="200"
                  y1="200"
                  x2={node.cx}
                  y2={node.cy}
                  stroke="rgba(168, 199, 255, 0.14)"
                  strokeWidth="1"
                />
                <circle
                  cx={node.cx}
                  cy={node.cy}
                  r="7"
                  stroke="rgba(233, 237, 242, 0.16)"
                  strokeWidth="1"
                  fill="rgba(15, 21, 29, 0.7)"
                />
                <circle
                  cx={node.cx}
                  cy={node.cy}
                  r="2.5"
                  fill="#A8C7FF"
                  fillOpacity="0.95"
                />
              </g>
            ))}
          </svg>
        </div>

        {/* Capa frontal: núcleo elevado de vidrio y metal con el isotipo */}
        <div
          style={{ transform: "translateZ(36px)" }}
          className="absolute left-1/2 top-1/2 flex h-[104px] w-[104px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-3xl border border-white/[0.18] bg-gradient-to-b from-white/[0.1] via-[#142C46]/50 to-[#0b0f14]/90 shadow-[0_24px_60px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-2xl sm:h-[120px] sm:w-[120px]"
        >
          <div className="flex h-[76px] w-[76px] items-center justify-center rounded-2xl border border-white/[0.08] bg-[#0f151d]/75 sm:h-[88px] sm:w-[88px]">
            <Image
              src="/logo-mark.png"
              alt=""
              width={56}
              height={56}
              priority
              className="h-11 w-11 object-contain sm:h-13 sm:w-13"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};
