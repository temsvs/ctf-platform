"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./Partners.module.css";

type PartnerLogo = {
  name: string;
  src: string;
  width: number;
  height: number;
  imageClassName?: string;
};

const PARTNERS: PartnerLogo[] = [
  {
    name: "Google",
    src: "/assets/partners/google.svg",
    width: 286,
    height: 286
  },
  {
    name: "Microsoft",
    src: "/assets/partners/microsoft.svg",
    width: 305,
    height: 305
  },
  {
    name: "Apple",
    src: "/assets/partners/apple.svg",
    width: 120,
    height: 120,
    imageClassName: styles.logoImageCompact
  },
  {
    name: "Adobe",
    src: "/assets/partners/adobe.svg",
    width: 319,
    height: 319
  },
  {
    name: "IBM",
    src: "/assets/partners/ibm.svg",
    width: 169,
    height: 223,
    imageClassName: styles.logoImageWide
  }
];

const MARQUEE_ITEMS = [...PARTNERS, ...PARTNERS];

export function Partners() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section id="partners" className={styles.partners}>
      <div className={styles.inner}>
        <div className={styles.textBlock}>
          <h2 className={styles.title}>Our partners</h2>
          <p className={styles.description}>
            We partner with leading hardware and software providers to offer you the best training and recruitment
            experience.
          </p>
        </div>

        <div className={styles.marqueeShell}>
          <div className={styles.divider} aria-hidden />

          <div className={styles.logosArea}>
            <div className={`${styles.track} ${isPaused ? styles.trackPaused : ""}`}>
              {MARQUEE_ITEMS.map((partner, index) => (
                <div
                  key={`${partner.name}-${index}`}
                  className={styles.logo}
                  onMouseEnter={() => setIsPaused(true)}
                  onMouseLeave={() => setIsPaused(false)}
                >
                  <Image
                    src={partner.src}
                    alt={partner.name}
                    width={partner.width}
                    height={partner.height}
                    className={`${styles.logoImage} ${partner.imageClassName ?? ""}`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
