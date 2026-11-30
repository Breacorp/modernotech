"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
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

export interface LightSweepProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Reflejo de luz diagonal que recorre la superficie al pasar el cursor.
 * Se desactiva automáticamente en dispositivos táctiles o con prefers-reduced-motion.
 */
export function LightSweep({ children, className }: LightSweepProps) {
  const { prefersReducedMotion, isTouchDevice, disabled } = useModernoMotion();
  const [sweeping, setSweeping] = useState(false);

  const interactive = !prefersReducedMotion && !isTouchDevice && !disabled;

  if (!interactive) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      onMouseEnter={() => setSweeping(true)}
      onMouseLeave={() => setSweeping(false)}
      className={`relative overflow-hidden ${className ?? ""}`}
    >
      <motion.div
        aria-hidden="true"
        initial={{ x: "-120%", opacity: 0 }}
        animate={
          sweeping
            ? { x: "140%", opacity: [0, 0.55, 0] }
            : { x: "-120%", opacity: 0 }
        }
        transition={{
          duration: 0.75,
          ease: MOTION_EASINGS.easeOut,
        }}
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.12] to-transparent"
      />
      {children}
    </div>
  );
}

export interface ScrollTransformProps {
  children: React.ReactNode;
  yRange?: [number, number];
  xRange?: [number, number];
  scaleRange?: [number, number];
  rotateRange?: [number, number];
  opacityRange?: [number, number];
  className?: string;
}

/**
 * Vincula escala, rotación, opacidad y desplazamiento al progreso real del scroll.
 */
export function ScrollTransform({
  children,
  yRange = [0, 0],
  xRange = [0, 0],
  scaleRange = [1, 1],
  rotateRange = [0, 0],
  opacityRange = [1, 1],
  className,
}: ScrollTransformProps) {
  const { prefersReducedMotion, disabled } = useModernoMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], yRange);
  const x = useTransform(scrollYProgress, [0, 1], xRange);
  const scale = useTransform(scrollYProgress, [0, 1], scaleRange);
  const rotate = useTransform(scrollYProgress, [0, 1], rotateRange);
  const opacity = useTransform(scrollYProgress, [0, 1], opacityRange);

  if (prefersReducedMotion || disabled) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y, x, scale, rotate, opacity }}>
        {children}
      </motion.div>
    </div>
  );
}

export interface ParallaxLayerProps {
  children: React.ReactNode;
  speed?: number;
  direction?: "vertical" | "horizontal";
  className?: string;
}

/**
 * Genera planos de profundidad con desplazamiento diferencial respecto al scroll.
 * Se desactiva en dispositivos táctiles y con prefers-reduced-motion.
 */
export function ParallaxLayer({
  children,
  speed = 0.12,
  direction = "vertical",
  className,
}: ParallaxLayerProps) {
  const { prefersReducedMotion, isTouchDevice, disabled } = useModernoMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const range = 120 * speed;
  const offset = useTransform(scrollYProgress, [0, 1], [-range, range]);

  if (prefersReducedMotion || isTouchDevice || disabled) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={direction === "vertical" ? { y: offset } : { x: offset }}>
        {children}
      </motion.div>
    </div>
  );
}

export interface SmoothMaskRevealProps {
  children: React.ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}

/**
 * Revelado progresivo mediante máscara suave (clip-path) y opacidad.
 */
export function SmoothMaskReveal({
  children,
  delay = 0,
  immediate = false,
  className,
}: SmoothMaskRevealProps) {
  const { prefersReducedMotion, disabled } = useModernoMotion();

  if (prefersReducedMotion || disabled) {
    return <div className={className}>{children}</div>;
  }

  const target = { opacity: 1, clipPath: "inset(0% 0% 0% 0%)" };

  return (
    <motion.div
      initial={{ opacity: 0, clipPath: "inset(8% 0% 0% 0%)" }}
      {...(immediate
        ? { animate: target }
        : { whileInView: target, viewport: MOTION_VIEWPORT })}
      transition={{
        duration: MOTION_DURATIONS.section,
        delay,
        ease: MOTION_EASINGS.easeOut,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

