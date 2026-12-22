import { SCREENSHOT_TUTORIAL, STEPS, STEPS_TITLE } from "@/lib/content/landing";

import { LandingSection } from "./landing-section";
import styles from "./landing.module.css";

function ScreenshotTutorial() {
  return (
    <details id="tutorial-captura" className={styles.tutorial} open>
      <summary className={styles.tutorialSummary}>{SCREENSHOT_TUTORIAL.summary}</summary>
      <div className={styles.tutorialBody}>
        <p>
          <strong>{SCREENSHOT_TUTORIAL.title}.</strong>
        </p>
        <ul className={styles.tutorialList}>
          {SCREENSHOT_TUTORIAL.items.map((item) => (
            <li key={item.label}>
              <strong>{item.label}:</strong> {item.text}
            </li>
          ))}
        </ul>
        <p>{SCREENSHOT_TUTORIAL.note}</p>
      </div>
    </details>
  );
}

export function LandingHow() {
  return (
    <LandingSection id="como-funciona" title={STEPS_TITLE} tone="plain">
      <ol className={styles.steps}>
        {STEPS.map((step, index) => (
          <li key={step.title} className={styles.step}>
            <span className={styles.stepNumber} aria-hidden="true">
              {index + 1}
            </span>
            <div className={styles.stepBody}>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepText}>{step.body}</p>
              {step.withTutorial ? <ScreenshotTutorial /> : null}
            </div>
          </li>
        ))}
      </ol>
    </LandingSection>
  );
}
