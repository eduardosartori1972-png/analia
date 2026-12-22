import { HERO } from "@/lib/content/landing";

import { LandingCtaButton } from "./landing-cta-button";
import styles from "./landing.module.css";

export function LandingHero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.heroInner}>
        <p className={styles.eyebrow}>{HERO.eyebrow}</p>
        <h1 id="hero-title" className={styles.heroTitle}>
          {HERO.title}
        </h1>
        <p className={styles.heroLead}>{HERO.subtitle}</p>
        <LandingCtaButton />
        <p className={styles.trust}>{HERO.trustLine}</p>
      </div>
    </section>
  );
}
