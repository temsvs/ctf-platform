 "use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./Reviews.module.css";

type StarType = "full" | "half" | "empty";

type ReviewCard = {
  name: string;
  review: string;
  stars: StarType[];
  positionClass: string;
  row: 1 | 2 | 3;
};

const STAR_ICON: Record<StarType, string> = {
  full: "/assets/icon/starFullFill.svg",
  half: "/assets/icon/starHalf.svg",
  empty: "/assets/icon/starNotFill.svg"
};

const REVIEWS: ReviewCard[] = [
  {
    name: "ADAM D.",
    review:
      "I had zero practical experience before joining this CTF platform. Six months later, I passed my OSCP and landed a junior pentesting role. The labs are brutal in the best way possible.",
    stars: ["full", "full", "full", "full", "full"],
    positionClass: styles.cardPos1,
    row: 1
  },
  {
    name: "DANIEL W.",
    review:
      "I'm a college student with no industry connections. The platform's web security track taught me SQLi, XSS, and SSRF inside out. That knowledge helped me ace an internship interview at a major cybersecurity firm.",
    stars: ["full", "full", "full", "full", "full"],
    positionClass: styles.cardPos2,
    row: 1
  },
  {
    name: "BENJAMIN T.",
    review:
      "I'm a career switcher from mechanical engineering. Your beginner-friendly challenges and active Discord community made complex topics accessible. I'm now a junior penetration tester - something I never thought possible.",
    stars: ["full", "full", "full", "full", "full"],
    positionClass: styles.cardPos3,
    row: 1
  },
  {
    name: "SARAH J.",
    review:
      "As a self-taught developer, I knew nothing about binary exploitation. The platform's challenges taught me buffer overflows and ROP chains. Now I work as a security engineer at a fintech company.",
    stars: ["full", "full", "full", "full", "empty"],
    positionClass: styles.cardPos4,
    row: 1
  },
  {
    name: "OLIVIA M.",
    review:
      "I've tried many CTF sites, but yours has the best learning curve. Each solved challenge comes with a detailed explanation. I finally understand cryptography and even found a job as a security analyst thanks to the skills I built here.",
    stars: ["full", "full", "full", "full", "full"],
    positionClass: styles.cardPos5,
    row: 2
  },
  {
    name: "MICHAEL R.",
    review:
      "I used to think CTFs were just for fun. But after solving 40+ real-world scenarios here, I got invited to a bug bounty program and made my first $2,000. This platform literally changed my career path.",
    stars: ["full", "full", "full", "full", "half"],
    positionClass: styles.cardPos6,
    row: 2
  },
  {
    name: "JAMES L.",
    review:
      "After getting stuck in helpdesk for three years, I started grinding your CTF platform every evening. Within four months, I earned my first certification and got promoted to a security operations role. Best decision ever.",
    stars: ["full", "full", "full", "full", "full"],
    positionClass: styles.cardPos7,
    row: 2
  },
  {
    name: "EMILY K.",
    review:
      "The forensics and memory analysis tasks were incredibly realistic. I put those projects on my GitHub, and a recruiter reached out within two weeks. I start my DFIR role next month. Thank you!",
    stars: ["full", "full", "full", "full", "half"],
    positionClass: styles.cardPos8,
    row: 2
  },
  {
    name: "SOPHIA N.",
    review:
      "The platform taught me how to think like an attacker. I applied those techniques in my own company's internal red team assessment, and leadership noticed. Now I lead our purple team exercises.",
    stars: ["full", "full", "full", "full", "empty"],
    positionClass: styles.cardPos9,
    row: 3
  },
  {
    name: "ALEX P.",
    review:
      "Before this platform, I could solve only basic CTF tasks. The structured paths and realistic labs helped me build confidence in web and network security. I now contribute to security testing in my team.",
    stars: ["full", "full", "full", "full", "half"],
    positionClass: styles.cardPos10,
    row: 3
  },
  {
    name: "NORA V.",
    review:
      "I joined to improve my incident response skills, but got much more. The blue-team style challenges made me faster at log analysis and threat triage. My manager noticed the difference within weeks.",
    stars: ["full", "full", "full", "full", "full"],
    positionClass: styles.cardPos11,
    row: 3
  },
  {
    name: "IVAN K.",
    review:
      "The platform gave me practical repetition I never had in theory-only courses. I can now confidently explain attack chains, mitigate issues, and communicate findings to non-technical stakeholders.",
    stars: ["full", "full", "full", "full", "empty"],
    positionClass: styles.cardPos12,
    row: 3
  }
];

export function Reviews() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const fieldRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const ghostCardRefs = useRef<Array<HTMLElement | null>>([]);
  const hoveredIndexRef = useRef<number | null>(null);

  useEffect(() => {
    hoveredIndexRef.current = hoveredIndex;
  }, [hoveredIndex]);

  useEffect(() => {
    const field = fieldRef.current;
    const mainNodes = cardRefs.current as Array<HTMLElement | null>;
    const ghostNodes = ghostCardRefs.current as Array<HTMLElement | null>;
    if (
      !field ||
      mainNodes.length !== REVIEWS.length ||
      ghostNodes.length !== REVIEWS.length ||
      mainNodes.some((node) => !node) ||
      ghostNodes.some((node) => !node)
    ) {
      return;
    }

    const metadata = REVIEWS.map((item, index) => {
      const mainNode = mainNodes[index] as HTMLElement;
      const ghostNode = ghostNodes[index] as HTMLElement;
      const left = Number.parseFloat(window.getComputedStyle(mainNode).left) || 0;
      const speed = 22;
      return { mainNode, ghostNode, left, speed, shiftX: 0, row: item.row, rowSpan: 0 };
    });

    const cardWidth = 460;

    const rowMap = new Map<number, typeof metadata>();
    for (const item of metadata) {
      const rowItems = rowMap.get(item.row) ?? [];
      rowItems.push(item);
      rowMap.set(item.row, rowItems);
    }

    rowMap.forEach((rowItems) => {
      const leftValues = rowItems.map((item) => item.left);
      const minLeft = Math.min(...leftValues);
      const maxLeft = Math.max(...leftValues);
      const rowSpan = maxLeft - minLeft + cardWidth + 40;
      for (const item of rowItems) {
        item.rowSpan = rowSpan;
      }
    });

    let rafId = 0;
    let prevTime = performance.now();

    const tick = (time: number) => {
      const dt = Math.min(40, time - prevTime) / 1000;
      prevTime = time;
      const fieldWidth = field.clientWidth;

      if (hoveredIndexRef.current === null) {
        for (const item of metadata) {
          item.shiftX += item.speed * dt;
          const realX = item.left + item.shiftX;
          if (realX > fieldWidth + cardWidth) {
            item.shiftX -= item.rowSpan;
          }
          item.mainNode.style.setProperty("--flow-x", `${item.shiftX}px`);
          item.ghostNode.style.setProperty("--flow-x", `${item.shiftX - item.rowSpan}px`);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section id="reviews" className={styles.reviews}>
      <div className={styles.content}>
        <h2 id="reviews-title" className={styles.title}>
          What <span className={styles.accent}>users</span> say about us
        </h2>
        <p className={styles.description}>
          Users who have gained experience and are using it in their work
        </p>

        <div ref={fieldRef} className={`${styles.cardsField} ${hoveredIndex !== null ? styles.isHovering : ""}`}>
          {REVIEWS.map((item, index) => (
            <div key={item.name}>
              <article
                key={`${item.name}-main`}
                ref={(node) => {
                  cardRefs.current[index] = node;
                }}
                className={`${styles.reviewCard} ${item.positionClass} ${
                  hoveredIndex === index ? styles.isHovered : ""
                }`}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className={styles.reviewCardInner}>
                  <div className={styles.stars}>
                    {item.stars.map((star, index) => (
                      <Image key={`${item.name}-star-main-${index}`} src={STAR_ICON[star]} alt="" aria-hidden width={22} height={22} />
                    ))}
                  </div>
                  <h3 className={styles.name}>{item.name}</h3>
                  <p className={styles.reviewText}>{item.review}</p>
                </div>
              </article>

              <article
                key={`${item.name}-ghost`}
                ref={(node) => {
                  ghostCardRefs.current[index] = node;
                }}
                className={`${styles.reviewCard} ${styles.ghostCard} ${item.positionClass} ${
                  hoveredIndex === index ? styles.isHovered : ""
                }`}
                aria-hidden
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className={styles.reviewCardInner}>
                  <div className={styles.stars}>
                    {item.stars.map((star, index) => (
                      <Image key={`${item.name}-star-ghost-${index}`} src={STAR_ICON[star]} alt="" aria-hidden width={22} height={22} />
                    ))}
                  </div>
                  <h3 className={styles.name}>{item.name}</h3>
                  <p className={styles.reviewText}>{item.review}</p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
