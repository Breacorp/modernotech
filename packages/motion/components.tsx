"use client";

import React, { useRef, useState } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import {
  MOTION_DISTANCES,
  MOTION_DURATIONS,
  MOTION_EASINGS,
  MOTION_STAGGER,
  MOTION_VIEWPORT,
  type MotionDurationKey,
} from "./presets";
import { useModernoMotion } from "./core";

export interface RevealProps extends Omit<HTMLMotionProps<"div">, "initial" | "whileInView" | "animate"> {
  children: React.ReactNode;
  delay?: number;
  duration?: MotionDurationKey | number;
  distance?: number;
  /** Si es true, anima al montar (ideal para Hero above-the-fold) */
  immediate?: boolean;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  duration = "emphasis",
  distance = MOTION_DISTANCES.revealY,
  immediate = false,
  className,
  ...rest
}: RevealProps) {
  const { prefersReducedMotion, disabled } = useModernoMotion();
  const resolvedDuration = typeof duration === "number" ? duration : MOTION_DURATIONS[duration];

  if (prefersReducedMotion || disabled) {
    return <div className={className}>{children}</div>;
  }

  const target = { opacity: 1, y: 0 };
  const transition = {
    duration: resolvedDuration,
    delay,
    ease: MOTION_EASINGS.easeOut,
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: distance }}
      {...(immediate
        ? { animate: target }
        : { whileInView: target, viewport: MOTION_VIEWPORT })}
      transition={transition}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export interface FadeInProps extends Omit<HTMLMotionProps<"div">, "initial" | "whileInView" | "animate"> {
  children: React.ReactNode;
  delay?: number;
  duration?: MotionDurationKey | number;
  immediate?: boolean;
  className?: string;
}

export function FadeIn({
  children,
  delay = 0,
  duration = "standard",
  immediate = false,
  className,
  ...rest
}: FadeInProps) {
  const { prefersReducedMotion, disabled } = useModernoMotion();
  const resolvedDuration = typeof duration === "number" ? duration : MOTION_DURATIONS[duration];

  if (prefersReducedMotion || disabled) {
    return <div className={className}>{children}</div>;
  }

  const target = { opacity: 1 };
  const transition = {
    duration: resolvedDuration,
    delay,
    ease: MOTION_EASINGS.easeOut,
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      {...(immediate
        ? { animate: target }
        : { whileInView: target, viewport: MOTION_VIEWPORT })}
      transition={transition}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export interface SlideInProps extends Omit<HTMLMotionProps<"div">, "initial" | "whileInView" | "animate"> {
  children: React.ReactNode;
  direction?: "left" | "right" | "up" | "down";
  delay?: number;
  duration?: MotionDurationKey | number;
  distance?: number;
  immediate?: boolean;
  className?: string;
}

export function SlideIn({
  children,
  direction = "up",
  delay = 0,
  duration = "standard",
  distance = MOTION_DISTANCES.slideX,
  immediate = false,
  className,
  ...rest
}: SlideInProps) {
  const { prefersReducedMotion, disabled } = useModernoMotion();
  const resolvedDuration = typeof duration === "number" ? duration : MOTION_DURATIONS[duration];

  if (prefersReducedMotion || disabled) {
    return <div className={className}>{children}</div>;
  }

  const offset = {
    left: { x: -distance, y: 0 },
    right: { x: distance, y: 0 },
    up: { x: 0, y: distance },
    down: { x: 0, y: -distance },
  }[direction];

  const target = { opacity: 1, x: 0, y: 0 };
  const transition = {
    duration: resolvedDuration,
    delay,
    ease: MOTION_EASINGS.easeOut,
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      {...(immediate
        ? { animate: target }
        : { whileInView: target, viewport: MOTION_VIEWPORT })}
      transition={transition}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export interface StaggerProps extends Omit<HTMLMotionProps<"div">, "initial" | "whileInView" | "animate" | "variants"> {
  children: React.ReactNode;
  staggerDelay?: number;
  delayChildren?: number;
  immediate?: boolean;
  className?: string;
}

export function Stagger({
  children,
  staggerDelay = MOTION_STAGGER.default,
  delayChildren = 0,
  immediate = false,
  className,
  ...rest
}: StaggerProps) {
  const { prefersReducedMotion, disabled } = useModernoMotion();

  if (prefersReducedMotion || disabled) {
    return <div className={className}>{children}</div>;
  }

  const variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDelay,
        delayChildren,
      },
    },
  };

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      {...(immediate
        ? { animate: "visible" }
        : { whileInView: "visible", viewport: MOTION_VIEWPORT })}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export interface StaggerItemProps extends Omit<HTMLMotionProps<"div">, "variants"> {
  children: React.ReactNode;
  distance?: number;
  duration?: MotionDurationKey | number;
  className?: string;
}

export function StaggerItem({
  children,
  distance = MOTION_DISTANCES.revealY,
  duration = "emphasis",
  className,
  ...rest
}: StaggerItemProps) {
  const { prefersReducedMotion, disabled } = useModernoMotion();
  const resolvedDuration = typeof duration === "number" ? duration : MOTION_DURATIONS[duration];

  if (prefersReducedMotion || disabled) {
    return <div className={className}>{children}</div>;
  }

  const variants = {
    hidden: { opacity: 0, y: distance },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: resolvedDuration,
        ease: MOTION_EASINGS.easeOut,
      },
    },
  };

  return (
    <motion.div variants={variants} className={className} {...rest}>
      {children}
    </motion.div>
  );
}

export interface TiltCardProps {
  children: React.ReactNode;
  maxTilt?: number;
  scale?: number;
  className?: string;
}

/**
 * Tarjeta con profundidad sutil al mover el cursor.
 * Se desactiva automáticamente en dispositivos táctiles o con prefers-reduced-motion.
 */
export function TiltCard({
  children,
  maxTilt = 4,
  scale = 1.01,
  className,
}: TiltCardProps) {
  const { prefersReducedMotion, isTouchDevice, disabled } = useModernoMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, isHovered: false });

  const interactive = !prefersReducedMotion && !isTouchDevice && !disabled;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * maxTilt * 2,
      rotateY: x * maxTilt * 2,
      isHovered: true,
    });
  };

  const handleMouseLeave = () => {
    if (!interactive) return;
    setTilt({ rotateX: 0, rotateY: 0, isHovered: false });
  };

  if (!interactive) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX: tilt.rotateX,
        rotateY: tilt.rotateY,
        scale: tilt.isHovered ? scale : 1,
      }}
      transition={{ duration: MOTION_DURATIONS.fast, ease: MOTION_EASINGS.easeOut }}
      style={{ transformStyle: "preserve-3d", perspective: 900 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export interface MagneticButtonProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}

/**
 * Contenedor con microinteracción magnética sutil para botones y CTAs.
 * Se desactiva automáticamente en dispositivos táctiles o con prefers-reduced-motion.
 */
export function MagneticButton({
  children,
  strength = 0.2,
  className,
}: MagneticButtonProps) {
  const { prefersReducedMotion, isTouchDevice, disabled } = useModernoMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const interactive = !prefersReducedMotion && !isTouchDevice && !disabled;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x, y });
  };

  const handleMouseLeave = () => {
    if (!interactive) return;
    setOffset({ x: 0, y: 0 });
  };

  if (!interactive) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ duration: MOTION_DURATIONS.fast, ease: MOTION_EASINGS.easeOut }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

