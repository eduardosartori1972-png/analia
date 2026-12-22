import Link from "next/link";

import {
  CONTACT_EMAIL,
  PRIVACY_BLOCKS,
  PRIVACY_CONTACT_AFTER,
  PRIVACY_CONTACT_BEFORE,
  PRIVACY_MORE,
  PRIVACY_TITLE,
} from "@/lib/content/landing";

import { LandingSection } from "./landing-section";
import styles from "./landing.module.css";

export function LandingPrivacy() {
  return (
    <LandingSection id="privacidad" title={PRIVACY_TITLE} tone="mint">
      <div className={styles.privacyGrid}>
        {PRIVACY_BLOCKS.map((block) => (
          <div key={block.title} className={styles.privacyBlock}>
            <h3 className={styles.privacyTitle}>{block.title}</h3>
            <p className={styles.privacyBody}>{block.body}</p>
          </div>
        ))}
      </div>

      <p className={styles.privacyMore}>
        <Link href="/privacidad">{PRIVACY_MORE}</Link>
      </p>

      <p className={styles.privacyContact}>
        {PRIVACY_CONTACT_BEFORE}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        {PRIVACY_CONTACT_AFTER}
      </p>
    </LandingSection>
  );
}
