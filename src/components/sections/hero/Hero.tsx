"use client";

import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import Image from "next/image";
import Link from "next/link";
import styles from "./Hero.module.css";

type HeroProps = {
  animateText: boolean;
};

export function Hero({ animateText }: HeroProps) {
  const subtitleRef = useRef<HTMLParagraphElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const plateRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);
  const descriptionRef = useRef<HTMLParagraphElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);
  const statsRef = useRef<HTMLDivElement | null>(null);
  const hasAnimatedRef = useRef(false);

  useLayoutEffect(() => {
    if (!animateText || hasAnimatedRef.current) {
      return;
    }

    const subtitle = subtitleRef.current;
    const title = titleRef.current;
    const plate = plateRef.current;
    const line = lineRef.current;
    const description = descriptionRef.current;
    const cta = ctaRef.current;
    const stats = statsRef.current;

    if (!subtitle || !title || !plate || !line || !description || !cta || !stats) {
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.fromTo(
        subtitle,
        { y: -70, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" }
      )
        .fromTo(title, { y: -70, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: "power2.out" }, "<0.1")
        .fromTo(
          plate,
          { clipPath: "inset(0 100% 0 0)" },
          { clipPath: "inset(0 0% 0 0)", duration: 0.65, ease: "power2.out" },
          "+=0.08"
        )
        .fromTo(
          line,
          { scaleY: 0, opacity: 1 },
          { scaleY: 1, opacity: 1, duration: 0.52, ease: "power2.out" },
          "+=0.08"
        )
        .fromTo(
          description,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.42, ease: "power2.out" },
          "+=0.04"
        )
        .fromTo(cta, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.42, ease: "power2.out" }, "+=0.02")
        .fromTo(stats, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "power2.out" }, "+=0.04");
    });

    hasAnimatedRef.current = true;

    return () => {
      ctx.revert();
    };
  }, [animateText]);

  return (
    <section className={styles.hero}>
      <Image
        src="/assets/png/imgOne.png"
        alt=""
        aria-hidden
        width={1550}
        height={1700}
        className={styles.bgImageOne}
        priority
      />
      <Image
        src="/assets/png/imgTwo.png"
        alt=""
        aria-hidden
        width={688}
        height={362}
        className={styles.bgImageTwo}
        priority
      />

      <div className={styles.content}>
        <p ref={subtitleRef} className={styles.subtitle}>
          hands-on cyber security training platform
        </p>
        <h1 ref={titleRef} className={styles.title}>
          Anyone can learn
          <br />
          cyber security with
        </h1>
        <div id="hero-plate" ref={plateRef} className={styles.plate}>
          CTF PLATFORM
        </div>
        <div className={styles.lineTrack}>
          <div ref={lineRef} className={styles.line} />
        </div>
        <p ref={descriptionRef} className={styles.description}>
          Hands-on gamified platform for practical cyber security skills.
        </p>
        <div ref={ctaRef} className={styles.ctaWrap}>
          <Link href="/coming-soon" className={styles.ctaButton}>
            <span>JOIN FOR FREE</span>
            <Image src="/assets/icon/arrow.svg" alt="" aria-hidden width={12} height={12} />
          </Link>
        </div>
        <div ref={statsRef} className={styles.stats}>
          <div className={styles.statItem}>
            <p className={styles.statValue}>50+</p>
            <div className={styles.statLine} />
            <p className={styles.statLabel}>COMPLETED TRAINING</p>
          </div>
          <div className={styles.statItem}>
            <p className={styles.statValue}>20+</p>
            <div className={styles.statLine} />
            <p className={styles.statLabel}>TASKS AND QUESTIONS</p>
          </div>
          <div className={styles.statItem}>
            <p className={styles.statValue}>10+</p>
            <div className={styles.statLine} />
            <p className={styles.statLabel}>GET A JOB</p>
          </div>
        </div>
      </div>
    </section>
  );
}
