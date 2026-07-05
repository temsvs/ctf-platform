"use client";

import { useEffect, useState } from "react";
import styles from "./Preloader.module.css";

type PreloaderProps = {
  onFinish: () => void;
};

const LOADING_DURATION_MS = 1500;
const EXIT_ANIMATION_MS = 850;

export function Preloader({ onFinish }: PreloaderProps) {
  const [closing, setClosing] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const startClosingTimer = setTimeout(() => {
      setClosing(true);
    }, LOADING_DURATION_MS);

    const finishTimer = setTimeout(() => {
      setHidden(true);
      onFinish();
    }, LOADING_DURATION_MS + EXIT_ANIMATION_MS);

    return () => {
      clearTimeout(startClosingTimer);
      clearTimeout(finishTimer);
    };
  }, [onFinish]);

  if (hidden) {
    return null;
  }

  return (
    <div className={`${styles.overlay} ${closing ? styles.closing : ""}`}>
      <p className={styles.prompt}>
        <span>{">"}</span>
        <span className={styles.cursor}>|</span>
      </p>
    </div>
  );
}
