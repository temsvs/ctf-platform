"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { isComingSoonExperience } from "@/hooks/useCompactViewport";
import "lenis/dist/lenis.css";

type SmoothScrollProps = {
  children: ReactNode;
};

export function SmoothScroll({ children }: SmoothScrollProps) {
  const pathname = usePathname();

  useEffect(() => {
    if (isComingSoonExperience(pathname)) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;

    if (isTouchDevice) {
      ScrollTrigger.normalizeScroll(true);
    }

    const lenis = new Lenis({
      lerp: isTouchDevice ? 0.12 : 0.08,
      smoothWheel: true,
      syncTouch: true,
      syncTouchLerp: 0.1,
      touchMultiplier: 1.4,
      wheelMultiplier: 0.85
    });

    lenis.on("scroll", ScrollTrigger.update);

    ScrollTrigger.scrollerProxy(document.documentElement, {
      scrollTop(value) {
        if (typeof value === "number") {
          lenis.scrollTo(value, { immediate: true });
        }

        return lenis.scroll;
      },
      getBoundingClientRect() {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight
        };
      }
    });

    const handleLenisResize = () => {
      lenis.resize();
    };

    const handleWindowResize = () => {
      lenis.resize();
      ScrollTrigger.refresh();
    };

    ScrollTrigger.addEventListener("refresh", handleLenisResize);
    window.addEventListener("orientationchange", handleWindowResize);
    window.addEventListener("resize", handleWindowResize);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    ScrollTrigger.refresh();

    return () => {
      gsap.ticker.remove(tickerCallback);
      ScrollTrigger.removeEventListener("refresh", handleLenisResize);
      window.removeEventListener("orientationchange", handleWindowResize);
      window.removeEventListener("resize", handleWindowResize);
      ScrollTrigger.scrollerProxy(document.documentElement, {});
      if (isTouchDevice) {
        ScrollTrigger.normalizeScroll(false);
      }
      lenis.destroy();
      ScrollTrigger.refresh();
    };
  }, [pathname]);

  return children;
}
