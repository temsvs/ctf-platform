"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./ScrollMarquee.module.css";

const PHRASE_REPEAT = 4;

function Row1Phrase() {
  return (
    <span className={styles.phrase} aria-hidden>
      <span className={styles.fill}>LET&apos;S</span>
      <span className={styles.fill}>TEACH</span>
      <span className={styles.stroke}>TOGETHER</span>
    </span>
  );
}

function Row2Phrase() {
  return (
    <span className={styles.phrase} aria-hidden>
      <span className={styles.stroke}>LET&apos;S</span>
      <span className={styles.stroke}>TEACH</span>
      <span className={styles.fill}>TOGETHER</span>
    </span>
  );
}

function MarqueeTrack({ variant }: { variant: 1 | 2 }) {
  const Phrase = variant === 1 ? Row1Phrase : Row2Phrase;

  return (
    <>
      {Array.from({ length: PHRASE_REPEAT }, (_, index) => (
        <Phrase key={index} />
      ))}
    </>
  );
}

export function ScrollMarquee() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const row1TrackRef = useRef<HTMLDivElement | null>(null);
  const row2TrackRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const row1Track = row1TrackRef.current;
    const row2Track = row2TrackRef.current;
    const reviewsTitle = document.querySelector("#reviews-title");

    if (!section || !row1Track || !row2Track || !reviewsTitle) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const getMarqueeDistance = () => {
        const trackWidth = row1Track.scrollWidth;
        const viewportWidth = window.innerWidth;
        return Math.max(viewportWidth * 0.25, trackWidth * 0.15);
      };

      const refreshScrollTrigger = () => {
        ScrollTrigger.refresh();
      };

      gsap.timeline({
        scrollTrigger: {
          trigger: reviewsTitle,
          start: "top top",
          endTrigger: section,
          end: "bottom top",
          scrub: 3,
          invalidateOnRefresh: true
        }
      })
        .fromTo(
          row1Track,
          { x: () => -getMarqueeDistance() },
          { x: () => getMarqueeDistance(), ease: "none" },
          0
        )
        .fromTo(
          row2Track,
          { x: () => getMarqueeDistance() },
          { x: () => -getMarqueeDistance(), ease: "none" },
          0
        );

      window.addEventListener("resize", refreshScrollTrigger);
      window.addEventListener("orientationchange", refreshScrollTrigger);

      ScrollTrigger.refresh();

      return () => {
        window.removeEventListener("resize", refreshScrollTrigger);
        window.removeEventListener("orientationchange", refreshScrollTrigger);
      };
    }, section);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="scroll-marquee"
      ref={sectionRef}
      className={styles.scrollMarquee}
      aria-label="Let's teach together"
    >
      <div className={styles.rows}>
        <div className={styles.row}>
          <div ref={row1TrackRef} className={styles.track}>
            <MarqueeTrack variant={1} />
          </div>
        </div>

        <div className={styles.row}>
          <div ref={row2TrackRef} className={styles.track}>
            <MarqueeTrack variant={2} />
          </div>
        </div>
      </div>

      <span className={styles.srOnly}>Let&apos;s teach together</span>
    </section>
  );
}
