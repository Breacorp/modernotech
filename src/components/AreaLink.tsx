"use client";

import React from "react";

interface AreaLinkProps {
  area: string;
  targetId?: string;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
}

/**
 * Enlace a una sección del hub que además preselecciona un área del catálogo
 * sin recargar la página. ProductCatalog escucha `moderno:open-area`.
 */
export const AreaLink: React.FC<AreaLinkProps> = ({
  area,
  targetId = "productos",
  className,
  children,
  ariaLabel,
}) => {
  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const params = new URLSearchParams(window.location.search);
    params.set("area", area);
    const url = `${window.location.pathname}?${params.toString()}#${targetId}`;
    window.history.pushState(null, "", url);
    window.dispatchEvent(
      new CustomEvent("moderno:open-area", { detail: area })
    );
    document
      .getElementById(targetId)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <a
      href={`/?area=${area}#${targetId}`}
      onClick={handleClick}
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
};
