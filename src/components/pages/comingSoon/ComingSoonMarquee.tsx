"use client";

import { useEffect, useState } from "react";
import styles from "./ComingSoonMarquee.module.css";

const PHRASE_REPEAT = 6;

function getRowHeight() {
  const width = window.innerWidth;

  if (width <= 480) {
    return 44;
  }

  if (width <= 768) {
    return 52;
  }

  if (width <= 1024) {
    return 68;
  }

  return 86;
}

function Row1Phrase() {
  return (
    <span className={styles.phrase} aria-hidden>
      <span className={styles.fill}>IT</span>
      <span className={styles.fill}>WILL</span>
      <span className={styles.fill}>BE</span>
      <span className={styles.stroke}>READY</span>
      <span className={styles.stroke}>SOON</span>
    </span>
  );
}

function Row2Phrase() {
  return (
    <span className={styles.phrase} aria-hidden>
      <span className={styles.stroke}>IT</span>
      <span className={styles.stroke}>WILL</span>
      <span className={styles.stroke}>BE</span>
      <span className={styles.fill}>READY</span>
      <span className={styles.fill}>SOON</span>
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

function getRowCount() {
  return Math.max(6, Math.ceil(window.innerHeight / getRowHeight()));
}

export function ComingSoonMarquee() {
  const [rowCount, setRowCount] = useState(8);

  useEffect(() => {
    const updateRowCount = () => {
      setRowCount(getRowCount());
    };

    updateRowCount();
    window.addEventListener("resize", updateRowCount);

    return () => {
      window.removeEventListener("resize", updateRowCount);
    };
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <main className={styles.page} aria-label="It will be ready soon">
      <div className={styles.rows}>
        {Array.from({ length: rowCount }, (_, index) => {
          const variant = index % 2 === 0 ? 1 : 2;
          const directionClass = index % 2 === 0 ? styles.trackLeft : styles.trackRight;

          return (
            <div key={index} className={styles.row}>
              <div className={`${styles.track} ${directionClass}`}>
                <MarqueeTrack variant={variant} />
                <MarqueeTrack variant={variant} />
              </div>
            </div>
          );
        })}
      </div>

      <span className={styles.srOnly}>It will be ready soon</span>
    </main>
  );
}
