import Link from "next/link";

import styles from "./landing.module.css";

export function LandingHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Link href="/" className={styles.brand}>
          Naisa
        </Link>
        <nav aria-label="Secciones de la página" className={styles.nav}>
          <a href="#quienes-somos">Nosotros</a>
          <a href="#como-funciona">Cómo funciona</a>
          <a href="#dudas">Dudas</a>
          <a href="#privacidad">Privacidad</a>
        </nav>
      </div>
    </header>
  );
}
