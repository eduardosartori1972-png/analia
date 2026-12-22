import { CTA_TEXT, CTA_TITLE } from "@/lib/content/landing";

import { LandingCtaButton } from "./landing-cta-button";
import styles from "./landing.module.css";

export function LandingFinalCta() {
  return (
    <section className={`${styles.section} ${styles.white}`} aria-labelledby="cierre-title">
      <div className={styles.sectionInner}>
        <h2 id="cierre-title" className={styles.sectionTitle}>
          {CTA_TITLE}
        </h2>
        <p className={styles.ctaText}>{CTA_TEXT}</p>
        <LandingCtaButton />
      </div>
    </section>
  );
}
