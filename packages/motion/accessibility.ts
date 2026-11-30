"use client";

import { useEffect, useState } from "react";

export interface MotionCapabilities {
  /** El usuario tiene activado prefers-reduced-motion: reduce */
  prefersReducedMotion: boolean;
  /** Dispositivo táctil / sin hover fino (pointer: coarse o hover: none) */
  isTouchDevice: boolean;
}

/**
 * Hook que detecta preferencias de accesibilidad y capacidades del dispositivo
 * con limpieza automática de listeners al desmontar.
 */
export function useMotionCapabilities(): MotionCapabilities {
  const [capabilities, setCapabilities] = useState<MotionCapabilities>({
    prefersReducedMotion: false,
    isTouchDevice: false,
  });

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }

    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touchQuery = window.matchMedia("(pointer: coarse), (hover: none)");

    const update = () => {
      setCapabilities({
        prefersReducedMotion: reducedQuery.matches,
        isTouchDevice: touchQuery.matches,
      });
    };

    update();

    reducedQuery.addEventListener("change", update);
    touchQuery.addEventListener("change", update);

    return () => {
      reducedQuery.removeEventListener("change", update);
      touchQuery.removeEventListener("change", update);
    };
  }, []);

  return capabilities;
}

