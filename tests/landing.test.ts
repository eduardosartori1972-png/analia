import { describe, expect, it } from "vitest";

import {
  ABOUT_PARAGRAPHS,
  CONTACT_EMAIL,
  FAQS,
  HERO,
  PRIVACY_BLOCKS,
  STEPS,
} from "@/lib/content/landing";

function allCopy(): string {
  return [
    HERO.title,
    HERO.subtitle,
    HERO.ctaNoteBefore,
    HERO.ctaNoteAfter,
    HERO.trustLine,
    ...ABOUT_PARAGRAPHS,
    ...STEPS.flatMap((step) => [step.title, step.body]),
    ...FAQS.flatMap((faq) => [faq.question, faq.answer]),
    ...PRIVACY_BLOCKS.flatMap((block) => [block.title, block.body]),
  ].join("\n");
}

describe("contenido de la landing", () => {
  it("tiene las secciones y cantidades esperadas", () => {
    expect(HERO.title).toBe("Naisa. Tu segunda opinión.");
    expect(ABOUT_PARAGRAPHS.length).toBeGreaterThanOrEqual(3);
    expect(STEPS).toHaveLength(7);
    expect(FAQS).toHaveLength(6);
    expect(PRIVACY_BLOCKS).toHaveLength(4);
  });

  it("no promete protección ni seguridad", () => {
    const copy = allCopy();

    expect(copy).not.toMatch(/es seguro/i);
    expect(copy).not.toMatch(/100\s*%/i);
    expect(copy).not.toMatch(/garantizad/i);
    expect(copy).not.toMatch(/te protegemos/i);
  });

  it("el correo de contacto es el de soporte", () => {
    expect(CONTACT_EMAIL).toBe("analia.soporte@gmail.com");
  });

  it("el paso 4 nombra los cuatro veredictos", () => {
    const step = STEPS[3]?.body ?? "";

    expect(step).toContain("verde");
    expect(step).toContain("amarillo");
    expect(step).toContain("rojo");
    expect(step).toContain("gris");
    expect(step).toContain("no puedo saber si es segura");
  });

  it("el paso final no invita a compartir el mensaje con Naisa", () => {
    const step = STEPS[6];

    expect(step?.title).not.toContain("Compartilo");
    expect(step?.title).toContain("no toques nada");
  });

  it("la privacidad dice que no entrena y aclara la retención", () => {
    const copy = PRIVACY_BLOCKS.map((block) => block.body).join(" ");

    expect(copy).toMatch(/no la usa para entrenar modelos/);
    expect(copy).toContain("30 días");
  });
});
