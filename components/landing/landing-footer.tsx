import Link from "next/link";

import { CONTACT_EMAIL, FOOTER_DISCLAIMER } from "@/lib/content/landing";

import styles from "./landing.module.css";

export function LandingFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <p className={styles.footerBrand}>Naisa</p>
        <p className={styles.footerNote}>{FOOTER_DISCLAIMER}</p>
        <nav aria-label="Enlaces del sitio" className={styles.footerNav}>
          <Link href="/privacidad">Privacidad</Link>
          <a href={`mailto:${CONTACT_EMAIL}`}>Escribinos</a>
          <Link href="/app">Probar Naisa</Link>
        </nav>
        <p className={styles.footerCopy}>© {new Date().getFullYear()} Naisa</p>
      </div>
    </footer>
  );
}
