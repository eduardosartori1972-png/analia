import Link from "next/link";

import { CONTACT_EMAIL, HERO } from "@/lib/content/landing";

import styles from "./landing.module.css";

/** Botón "Probar Naisa" + la nota de prueba privada. Se usa en el hero y en el cierre. */
export function LandingCtaButton() {
  return (
    <div className={styles.cta}>
      <Link href="/app" className={`button ${styles.ctaButton}`}>
        {HERO.ctaLabel}
      </Link>
      <p className={styles.ctaNote}>
        {HERO.ctaNoteBefore}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        {HERO.ctaNoteAfter}
      </p>
    </div>
  );
}
