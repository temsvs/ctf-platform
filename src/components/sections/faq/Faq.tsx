"use client";

import { useState } from "react";
import styles from "./Faq.module.css";

type FaqItem = {
  question: string;
  answer: string;
};

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What is this CTF platform and who is it for?",
    answer:
      "It is a hands-on cyber security training platform built around Capture The Flag challenges, guided labs, and structured learning paths for beginners, students, career switchers, and experienced practitioners who want sharper offensive and defensive skills."
  },
  {
    question: "Do I need prior hacking experience to get started?",
    answer:
      "No. You can start from the basics with beginner-friendly challenges, clear explanations after each task, and progressive paths that introduce web, network, crypto, and binary topics step by step as your confidence grows."
  },
  {
    question: "How do labs and learning paths work?",
    answer:
      "Each path groups related challenges into practical scenarios. You solve tasks in realistic lab environments, unlock harder stages as you progress, and build a portfolio of skills that map directly to real security work."
  },
  {
    question: "Can I practice both offensive and defensive skills?",
    answer:
      "Yes. The platform covers red-team style exploitation as well as blue-team workflows such as log analysis, incident response, hardening, and detection, so you can train across the full security spectrum."
  },
  {
    question: "Is there a community or support when I get stuck?",
    answer:
      "You are not learning alone. Active community channels, write-ups, hints, and discussion around solved challenges help you move forward when a task feels too hard or unclear."
  },
  {
    question: "Will this help me prepare for certifications and real jobs?",
    answer:
      "The scenarios mirror skills tested in certifications like OSCP and roles such as pentester, security analyst, and DFIR engineer, giving you repeatable practice that translates into interviews and day-to-day work."
  }
];

function FaqArrow() {
  return (
    <svg width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden>
      <path
        d="M1 1.5L9 8.5L17 1.5"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Faq() {
  const [openIndexes, setOpenIndexes] = useState<Set<number>>(() => new Set());

  const toggleItem = (index: number) => {
    setOpenIndexes((current) => {
      const next = new Set(current);

      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }

      return next;
    });
  };

  return (
    <section id="faq" className={styles.faq}>
      <div className={styles.content}>
        <p className={styles.label}>FAQs</p>
        <h2 className={styles.heading}>
          Let&apos;s look at
          <br />
          the issues together
        </h2>

        <ul className={styles.list}>
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndexes.has(index);

            return (
              <li key={item.question} className={styles.item}>
                <button
                  type="button"
                  className={styles.question}
                  aria-expanded={isOpen}
                  onClick={() => toggleItem(index)}
                >
                  <span className={styles.questionText}>
                    {index + 1}. {item.question}
                  </span>
                  <span className={`${styles.arrow} ${isOpen ? styles.arrowOpen : ""}`}>
                    <FaqArrow />
                  </span>
                </button>

                <div className={`${styles.answerWrap} ${isOpen ? styles.answerWrapOpen : ""}`}>
                  <div className={styles.answerInner}>
                    <p className={styles.answer}>{item.answer}</p>
                  </div>
                </div>

                <div className={styles.divider} />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
