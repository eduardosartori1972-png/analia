import { FAQS, FAQ_TITLE } from "@/lib/content/landing";

import { LandingSection } from "./landing-section";
import styles from "./landing.module.css";

export function LandingFaq() {
  return (
    <LandingSection id="dudas" title={FAQ_TITLE} tone="plain">
      <div className={styles.faqList}>
        {FAQS.map((faq) => (
          <details key={faq.question} className={styles.faq}>
            <summary className={styles.faqSummary}>{faq.question}</summary>
            <p className={styles.faqAnswer}>{faq.answer}</p>
          </details>
        ))}
      </div>
    </LandingSection>
  );
}
