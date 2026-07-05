"use client";

import { useEffect, useState } from "react";

export const COMPACT_VIEWPORT_MAX_WIDTH = 1024;

export function isCompactViewport() {
  if (typeof window === "undefined") {
    return false;
  }

  return window.matchMedia(`(max-width: ${COMPACT_VIEWPORT_MAX_WIDTH}px)`).matches;
}

export function isComingSoonExperience(pathname: string) {
  return pathname === "/coming-soon" || (pathname === "/" && isCompactViewport());
}

export function useCompactViewport() {
  const [isCompact, setIsCompact] = useState<boolean | null>(null);

  useEffect(() => {
    const media = window.matchMedia(`(max-width: ${COMPACT_VIEWPORT_MAX_WIDTH}px)`);
    const update = () => setIsCompact(media.matches);

    update();
    media.addEventListener("change", update);

    return () => {
      media.removeEventListener("change", update);
    };
  }, []);

  return isCompact;
}
