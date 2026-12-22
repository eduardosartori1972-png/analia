import { describe, expect, it } from "vitest";

import type { Verdict } from "@/lib/analysis/contract";
import { VERDICT_PRESENTATION, combineTitleAndSummary } from "@/lib/analysis/presentation";

const VERDICTS: Verdict[] = [
  "sin_señales_visibles",
  "señales_sospechosas",
  "altamente_probable_estafa",
  "no_pude_analizar",
];

describe("presentación del veredicto", () => {
  it("cubre los cuatro veredictos", () => {
    for (const verdict of VERDICTS) {
      expect(VERDICT_PRESENTATION[verdict]).toBeDefined();
      expect(VERDICT_PRESENTATION[verdict].label.length).toBeGreaterThan(3);
    }
  });

  it("ninguna etiqueta afirma que algo sea seguro", () => {
    const labels = VERDICTS.map((verdict) => VERDICT_PRESENTATION[verdict].label);

    for (const label of labels) {
      // La única etiqueta que usa la palabra es la que aclara que no se puede saber.
      if (label === "No puedo saber si es segura") continue;
      expect(label).not.toMatch(/segur[oa]/i);
    }
  });

  it("el veredicto sin información usa la etiqueta nueva", () => {
    expect(VERDICT_PRESENTATION.no_pude_analizar.label).toBe("No puedo saber si es segura");
  });

  it("cada veredicto tiene un tono propio", () => {
    const tones = VERDICTS.map((verdict) => VERDICT_PRESENTATION[verdict].tone);
    expect(new Set(tones).size).toBe(VERDICTS.length);
  });

  it("el veredicto más grave es el único con tono de peligro", () => {
    const dangerous = VERDICTS.filter((verdict) => VERDICT_PRESENTATION[verdict].tone === "danger");
    expect(dangerous).toEqual(["altamente_probable_estafa"]);
  });

  it("une título y explicación sin duplicar el punto", () => {
    expect(
      combineTitleAndSummary("No tengo suficiente información", "La captura está cortada."),
    ).toBe("No tengo suficiente información. La captura está cortada.");
    expect(
      combineTitleAndSummary("No tengo suficiente información.", "La captura está cortada."),
    ).toBe("No tengo suficiente información. La captura está cortada.");
    expect(combineTitleAndSummary("Solo título", "")).toBe("Solo título");
  });
});
