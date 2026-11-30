/**
 * Moderno Motion — Presets & Design Tokens
 * Identidad de movimiento: minimalista, tecnológica, natural y discreta.
 */

export const MOTION_DURATIONS = {
  /** Interacciones rápidas (hover, micro-feedback): 180ms */
  fast: 0.18,
  /** Transiciones estándar de UI: 350ms */
  standard: 0.35,
  /** Apariciones destacadas (hero, cards clave): 600ms */
  emphasis: 0.6,
  /** Transiciones de sección completa: 700ms */
  section: 0.7,
} as const;

export const MOTION_STAGGER = {
  /** Intervalo estándar entre elementos hermanos: 85ms */
  default: 0.085,
  /** Intervalo compacto para listas densas: 55ms */
  tight: 0.055,
  /** Intervalo amplio para secciones editoriales: 100ms */
  relaxed: 0.1,
} as const;

export const MOTION_DISTANCES = {
  /** Desplazamiento vertical perceptible (35–45px) */
  revealY: 38,
  /** Desplazamiento horizontal para SlideIn */
  slideX: 32,
} as const;

/**
 * Curva principal Ease Out personalizada de Moderno Tech.
 * Rápida al inicio, desaceleración suave y precisa sin rebotes.
 */
export const MOTION_EASINGS = {
  easeOut: [0.22, 1, 0.36, 1] as const,
  easeInOut: [0.4, 0, 0.2, 1] as const,
  linear: [0, 0, 1, 1] as const,
} as const;

export const MOTION_TRANSITIONS = {
  fast: {
    duration: MOTION_DURATIONS.fast,
    ease: MOTION_EASINGS.easeOut,
  },
  standard: {
    duration: MOTION_DURATIONS.standard,
    ease: MOTION_EASINGS.easeOut,
  },
  emphasis: {
    duration: MOTION_DURATIONS.emphasis,
    ease: MOTION_EASINGS.easeOut,
  },
  section: {
    duration: MOTION_DURATIONS.section,
    ease: MOTION_EASINGS.easeOut,
  },
} as const;

export const MOTION_VIEWPORT = {
  once: true,
  amount: 0.15,
} as const;

export type MotionDurationKey = keyof typeof MOTION_DURATIONS;
export type MotionEasingKey = keyof typeof MOTION_EASINGS;

