import type { Metadata } from "next";

import { LandingAbout } from "@/components/landing/landing-about";
import { LandingFaq } from "@/components/landing/landing-faq";
import { LandingFinalCta } from "@/components/landing/landing-final-cta";
import { LandingFooter } from "@/components/landing/landing-footer";
import { LandingHeader } from "@/components/landing/landing-header";
import { LandingHero } from "@/components/landing/landing-hero";
import { LandingHow } from "@/components/landing/landing-how";
import { LandingPrivacy } from "@/components/landing/landing-privacy";
import styles from "@/components/landing/landing.module.css";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE } from "@/lib/site";

// La CSP usa un nonce por request (ADR-011).
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: SITE_TITLE },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: SITE_NAME,
    url: "/",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export default function LandingPage() {
  return (
    <>
      <LandingHeader />
      <main id="contenido" className={styles.page}>
        <LandingHero />
        <LandingHow />
        <LandingAbout />
        <LandingFaq />
        <LandingPrivacy />
        <LandingFinalCta />
      </main>
      <LandingFooter />
    </>
  );
}
