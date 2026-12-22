import type { ReactNode } from "react";

import styles from "./landing.module.css";

type Props = {
  id: string;
  title: string;
  tone?: "plain" | "mint" | "white";
  children: ReactNode;
};

const TONE_CLASS = {
  plain: styles.plain,
  mint: styles.mint,
  white: styles.white,
} as const;

/** Envoltorio de sección con id para las anclas y título asociado. */
export function LandingSection({ id, title, tone = "plain", children }: Props) {
  return (
    <section
      id={id}
      className={`${styles.section} ${TONE_CLASS[tone]}`}
      aria-labelledby={`${id}-title`}
    >
      <div className={styles.sectionInner}>
        <h2 id={`${id}-title`} className={styles.sectionTitle}>
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
