"use client";

import Image from "next/image";
import Link from "next/link";
import styles from "./Footer.module.css";

function ScrollTopArrow() {
  return (
    <svg width="16" height="10" viewBox="0 0 16 10" fill="none" aria-hidden>
      <path
        d="M1 8.5L8 1.5L15 8.5"
        stroke="#000000"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="footer" className={styles.footer}>
      <div className={styles.footerMain}>
        <div className={styles.inner}>
          <div className={styles.leftColumn}>
            <div className={styles.brandWrap}>
              <Image
                src="/assets/icon/icon.svg"
                alt="CTF Terminal logo"
                width={26}
                height={38}
                className={styles.logo}
              />
              <p className={styles.brandText}>CTF TERMINAL</p>
            </div>

            <p className={styles.hearText}>
              We would
              <br />
              love to
              <br />
              hear
              <br />
              from you.
            </p>

            <div className={styles.ctaWrap}>
              <Link href="/coming-soon" className={styles.ctaButton}>
                <span>JOIN FOR FREE</span>
                <Image src="/assets/icon/arrow.svg" alt="" aria-hidden width={12} height={12} />
              </Link>
            </div>
          </div>
        </div>

        <button type="button" className={styles.scrollTop} aria-label="Scroll to top" onClick={scrollToTop}>
          <ScrollTopArrow />
        </button>
      </div>

      <div className={styles.copyrightBar}>
        <div className={styles.copyrightLine} aria-hidden />
        <p className={styles.copyrightText}>Copyright © CTF PLATFORM 2026. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
