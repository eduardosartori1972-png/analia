import { ABOUT_PARAGRAPHS, ABOUT_TAGLINE, ABOUT_TITLE } from "@/lib/content/landing";

import { LandingSection } from "./landing-section";
import styles from "./landing.module.css";

export function LandingAbout() {
  return (
    <LandingSection id="quienes-somos" title={ABOUT_TITLE} tone="plain">
      <div className={styles.aboutText}>
        {ABOUT_PARAGRAPHS.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p className={styles.tagline}>{ABOUT_TAGLINE}</p>
      </div>
    </LandingSection>
  );
}
