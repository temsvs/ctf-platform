"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import styles from "./Training.module.css";
import { TrainingCardsCarousel } from "./TrainingCardsCarousel";

export function Training() {
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const descriptionRef = useRef<HTMLParagraphElement | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const title = titleRef.current;
    const description = descriptionRef.current;
    const carousel = carouselRef.current;

    if (!title || !description || !carousel) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: "#hero-plate",
            start: "top top",
            once: true
          }
        })
        .fromTo(
          title,
          { y: -70, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" }
        )
        .fromTo(
          description,
          { y: -56, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: "power2.out" },
          "-=0.12"
        )
        .fromTo(
          carousel,
          { y: -70, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
          "+=0.06"
        );
    });

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section id="training" className={styles.training}>
      <Image
        src="/assets/png/imgOne.png"
        alt=""
        aria-hidden
        width={1550}
        height={1700}
        className={styles.bgImage}
      />

      <div className={styles.content}>
        <h2 ref={titleRef} className={styles.title}>
          Real-world offensive & defensive
          <br />
          <span className={styles.cyber}>cyber security</span> training
        </h2>
        <p ref={descriptionRef} className={styles.description}>
          Access practical labs and learning pathways for all levels, from beginner to seasoned
          hacker.
        </p>

        <div ref={carouselRef} className={styles.carouselWrap}>
          <TrainingCardsCarousel />
        </div>
      </div>
    </section>
  );
}
