/**
 * @moderno/motion
 * Sistema centralizado de Motion Design de Moderno Tech.
 */

export {
  MOTION_DURATIONS,
  MOTION_STAGGER,
  MOTION_DISTANCES,
  MOTION_EASINGS,
  MOTION_TRANSITIONS,
  MOTION_VIEWPORT,
  type MotionDurationKey,
  type MotionEasingKey,
} from "./presets";

export {
  useMotionCapabilities,
  type MotionCapabilities,
} from "./accessibility";

export {
  MotionProvider,
  MotionConfig,
  useModernoMotion,
  type MotionProviderProps,
  type ModernoMotionConfigValue,
} from "./core";

export {
  Reveal,
  FadeIn,
  SlideIn,
  Stagger,
  StaggerItem,
  TiltCard,
  MagneticButton,
  type RevealProps,
  type FadeInProps,
  type SlideInProps,
  type StaggerProps,
  type StaggerItemProps,
  type TiltCardProps,
  type MagneticButtonProps,
} from "./components";

export {
  AmbientBackground,
  TextReveal,
  InteractiveGlow,
  ScrollProgress,
  LightSweep,
  ScrollTransform,
  ParallaxLayer,
  SmoothMaskReveal,
  type AmbientBackgroundProps,
  type TextRevealProps,
  type InteractiveGlowProps,
  type ScrollProgressProps,
  type LightSweepProps,
  type ScrollTransformProps,
  type ParallaxLayerProps,
  type SmoothMaskRevealProps,
} from "./effects";

