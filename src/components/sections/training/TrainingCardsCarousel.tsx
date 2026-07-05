"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import styles from "./Training.module.css";

const CARDS = [
  {
    image: "/assets/pictures/computer.png",
    title: "LEARN BY DOING",
    description:
      "Dive straight into hands-on practice. No more passive theory - just real tasks, projects, and cases. You don't just memorize; you immediately apply and master the skill."
  },
  {
    image: "/assets/pictures/gamepad.png",
    title: "GUIDED LEARNING FOR ALL SKILLS",
    description:
      "Clear structure and support at every stage - suitable for any skill, from coding to cooking. You always know the next step and can rely on feedback whenever you need it."
  },
  {
    image: "/assets/pictures/city.png",
    title: "REAL-WORLD TRAINING",
    description:
      "Training that mirrors real life. We use only current examples, tools, and on-job scenarios. After the course, you're ready for actual work tasks - not just tests."
  },
  {
    image: "/assets/pictures/ladder.png",
    title: "ENGAGING AND FUN LESSONS",
    description:
      "Lessons you actually look forward to. Interactive challenges, game elements, and a lively format - learning stops being a chore and becomes a habit you enjoy."
  },
  {
    image: "/assets/pictures/wifi.png",
    title: "ONLINE ON-DEMAND LEARNING",
    description:
      "Learn at your own pace, whenever it suits you. All materials are available 24/7 on any device. Start without fixed schedules and re-watch difficult topics as many times as you need."
  },
  {
    image: "/assets/pictures/money.png",
    title: "COST-EFFECTIVE",
    description:
      "Maximum value for a fair price. Pay only for the modules you need - no hidden fees or locked-in long-term subscriptions. Quality learning that fits your budget."
  }
];

function getRelativeIndex(index: number, activeIndex: number, length: number) {
  let diff = (index - activeIndex + length) % length;
  if (diff > length / 2) {
    diff -= length;
  }
  return diff;
}

export function TrainingCardsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  const cards = useMemo(
    () =>
      CARDS.map((card, index) => ({
        ...card,
        index,
        relative: getRelativeIndex(index, activeIndex, CARDS.length)
      })),
    [activeIndex]
  );

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % CARDS.length);
  };

  const goToPrev = () => {
    setActiveIndex((prev) => (prev - 1 + CARDS.length) % CARDS.length);
  };

  return (
    <div className={styles.carousel}>
      <button
        type="button"
        className={`${styles.carouselArrow} ${styles.carouselArrowLeft}`}
        aria-label="Previous card"
        onClick={goToPrev}
      >
        &#8249;
      </button>

      {cards.map((card) => (
        <article
          key={card.image}
          className={styles.card}
          data-pos={
            card.relative === 0
              ? "center"
              : card.relative === -1
                ? "left"
                : card.relative === 1
                  ? "right"
                  : "hidden"
          }
          aria-hidden={Math.abs(card.relative) > 1}
        >
          <div className={styles.cardInner}>
            <Image
              src={card.image}
              alt=""
              aria-hidden
              width={460}
              height={620}
              className={styles.cardImage}
              priority={card.index < 3}
            />
            <div className={styles.cardContent}>
              <h3 className={styles.cardTitle}>{card.title}</h3>
              <p className={styles.cardDescription}>{card.description}</p>
            </div>
          </div>
        </article>
      ))}

      <button
        type="button"
        className={`${styles.carouselArrow} ${styles.carouselArrowRight}`}
        aria-label="Next card"
        onClick={goToNext}
      >
        &#8250;
      </button>
    </div>
  );
}
