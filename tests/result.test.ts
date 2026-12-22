import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { AnalysisResult } from "@/components/analysis-result";
import type { Analysis } from "@/lib/analysis/contract";

function makeAnalysis(overrides: Partial<Analysis> = {}): Analysis {
  return {
    verdict: "señales_sospechosas",
    title: "Hay señales sospechosas",
    summary: "El mensaje pide datos por un link.",
    reasons: ["Pide un link para verificar la cuenta.", "Apura con una amenaza."],
    nextSteps: ["No toques el link.", "Verificá por el canal oficial."],
    limits: "No puedo confirmar que sea una estafa.",
    escalation: "banking",
    hardData: { urls: [], phones: [], senders: [] },
    ...overrides,
  };
}

describe("tarjeta de resultado", () => {
  it("muestra 'Qué conviene hacer' antes de 'Qué veo'", () => {
    const html = renderToStaticMarkup(createElement(AnalysisResult, { analysis: makeAnalysis() }));

    expect(html).toContain("Qué conviene hacer");
    expect(html).toContain("Qué veo");
    expect(html.indexOf("Qué conviene hacer")).toBeLessThan(html.indexOf("Qué veo"));
  });

  it("muestra la etiqueta nueva del veredicto sin información", () => {
    const html = renderToStaticMarkup(
      createElement(AnalysisResult, {
        analysis: makeAnalysis({
          verdict: "no_pude_analizar",
          title: "No tengo suficiente información",
          summary: "La captura está cortada.",
        }),
      }),
    );

    expect(html).toContain("No puedo saber si es segura");
    expect(html).not.toContain("No pude analizarla");
  });

  it("une el título con la explicación cuando no hay información suficiente", () => {
    const html = renderToStaticMarkup(
      createElement(AnalysisResult, {
        analysis: makeAnalysis({
          verdict: "no_pude_analizar",
          title: "No tengo suficiente información",
          summary: "La captura está cortada.",
        }),
      }),
    );

    expect(html).toContain("No tengo suficiente información. La captura está cortada.");
    expect(html).not.toContain('class="result__title"');
  });

  it("en los otros veredictos mantiene título y explicación separados", () => {
    const html = renderToStaticMarkup(createElement(AnalysisResult, { analysis: makeAnalysis() }));

    expect(html).toContain('class="result__title"');
    expect(html).toContain("Hay señales sospechosas");
  });
});
