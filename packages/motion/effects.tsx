"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { MOTION_DURATIONS, MOTION_EASINGS, MOTION_VIEWPORT } from "./presets";
import { useModernoMotion } from "./core";

export interface AmbientBackgroundProps {
  className?: string;
}

/**
 * Iluminación ambiental azul/gris discreta para secciones clave (ej. Hero).
 * Estática si prefers-reduced-motion está activo.
 */
export function AmbientBackground({ className }: AmbientBackgroundProps) {
  const { prefersReducedMotion, disabled } = useModernoMotion();

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className ?? ""}`}
    >
      <motion.div
        initial={{ opacity: 0.55, scale: 1 }}
        animate={
          prefersReducedMotion || disabled
            ? { opacity: 0.55, scale: 1 }
            : { opacity: [0.5, 0.8, 0.5], scale: [1, 1.06, 1] }
        }
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-36 left-1/2 h-[30rem] w-[52rem] -translate-x-1/2 rounded-full bg-[#142C46]/55 blur-3xl"
      />
      <motion.div
        initial={{ opacity: 0.25 }}
        animate={
          prefersReducedMotion || disabled
            ? { opacity: 0.25 }
            : { opacity: [0.2, 0.4, 0.2] }
        }
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-12 left-1/2 h-[18rem] w-[32rem] -translate-x-1/2 rounded-full bg-sky-500/10 blur-3xl"
      />
    </div>
  );
}

export interface TextRevealProps {
  children: React.ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}

/**
 * Aparición progresiva para títulos y frases clave.
 */
export function TextReveal({
  children,
  delay = 0,
  immediate = false,
  className,
}: TextRevealProps) {
  const { prefersReducedMotion, disabled } = useModernoMotion();

  if (prefersReducedMotion || disabled) {
    return <div className={className}>{children}</div>;
  }

  const target = { opacity: 1, y: 0 };

  return (
    <div className={`overflow-hidden ${className ?? ""}`}>
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        {...(immediate
          ? { animate: target }
          : { whileInView: target, viewport: MOTION_VIEWPORT })}
        transition={{
          duration: MOTION_DURATIONS.emphasis,
          delay,
          ease: MOTION_EASINGS.easeOut,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export interface InteractiveGlowProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Halo radial sutil que sigue al cursor en desktop.
 * Se desactiva en dispositivos táctiles o con prefers-reduced-motion.
 */
export function InteractiveGlow({ children, className }: InteractiveGlowProps) {
  const { prefersReducedMotion, isTouchDevice, disabled } = useModernoMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0, active: false });

  const interactive = !prefersReducedMotion && !isTouchDevice && !disabled;

  if (!interactive) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        setPos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          active: true,
        });
      }}
      onMouseLeave={() => setPos((prev) => ({ ...prev, active: false }))}
      className={`relative overflow-hidden ${className ?? ""}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${pos.x}px ${pos.y}px, rgba(59, 130, 246, 0.08), transparent 65%)`,
        }}
      />
      {children}
    </div>
  );
}

export interface ScrollProgressProps {
  className?: string;
}

/**
 * Indicador de progreso de lectura superior, discreto y sin layout shift.
 */
export function ScrollProgress({ className }: ScrollProgressProps) {
  const { prefersReducedMotion, disabled } = useModernoMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  if (prefersReducedMotion || disabled) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className={`pointer-events-none fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-[var(--moderno-accent-light,#60a5fa)]/70 ${className ?? ""}`}
    />
  );
}

