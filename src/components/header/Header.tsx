import Image from "next/image";
import Link from "next/link";
import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.brandWrap}>
          <Image
            src="/assets/icon/icon.svg"
            alt="CTF Terminal logo"
            width={26}
            height={38}
            priority
            className={styles.logo}
          />
          <p className={styles.brandText}>CTF TERMINAL</p>
        </div>

        <p className={styles.centerText}>WELCOME</p>

        <div className={styles.actions}>
          <Link href="/coming-soon" className={`${styles.button} ${styles.buttonLogin}`}>
            LOG IN
          </Link>
          <Link href="/coming-soon" className={`${styles.button} ${styles.buttonJoin}`}>
            JOIN FOR FREE
          </Link>
        </div>
      </div>
    </header>
  );
}
