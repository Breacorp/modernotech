"use client";

import React, { createContext, useContext } from "react";
import { MotionConfig as FramerMotionConfig } from "framer-motion";
import { MOTION_TRANSITIONS } from "./presets";
import { useMotionCapabilities, type MotionCapabilities } from "./accessibility";

export interface ModernoMotionConfigValue extends MotionCapabilities {
  /** Desactiva animaciones complejas globalmente si se requiere */
  disabled?: boolean;
}

const MotionContext = createContext<ModernoMotionConfigValue>({
  prefersReducedMotion: false,
  isTouchDevice: false,
  disabled: false,
});

export interface MotionProviderProps {
  children: React.ReactNode;
  /** Fuerza la desactivación de animaciones (útil para tests o modo ahorro) */
  disabled?: boolean;
}

/**
 * Proveedor raíz de Moderno Motion.
 * Configura Framer Motion con `reducedMotion="user"` y expone capacidades del dispositivo.
 */
export function MotionProvider({ children, disabled = false }: MotionProviderProps) {
  const capabilities = useMotionCapabilities();

  return (
    <MotionContext.Provider value={{ ...capabilities, disabled }}>
      <FramerMotionConfig
        reducedMotion="user"
        transition={MOTION_TRANSITIONS.standard}
      >
        {children}
      </FramerMotionConfig>
    </MotionContext.Provider>
  );
}

/** Alias semántico para configuración de subárboles */
export const MotionConfig = MotionProvider;

export function useModernoMotion(): ModernoMotionConfigValue {
  return useContext(MotionContext);
}

