import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { CaptureUploader } from "@/components/capture-uploader";

/**
 * Render de servidor de la pantalla de carga: no hay DOM, pero alcanza para
 * fijar que existan las dos entradas (galería y cámara) y sus botones.
 */
describe("pantalla de carga de captura", () => {
  const html = renderToStaticMarkup(createElement(CaptureUploader));

  it("ofrece galería y cámara como dos inputs de imagen", () => {
    const inputs = html.match(/<input[^>]*type="file"[^>]*>/g) ?? [];

    expect(inputs).toHaveLength(2);
    expect(inputs.every((tag) => tag.includes('accept="image/*"'))).toBe(true);
    expect(inputs.filter((tag) => tag.includes('capture="environment"'))).toHaveLength(1);
  });

  it("muestra los dos botones de carga", () => {
    expect(html).toContain("Subir una captura");
    expect(html).toContain("Sacar una foto");
  });

  it("no muestra el botón de analizar: el análisis arranca solo", () => {
    expect(html).not.toMatch(/>\s*Analizar\s*</);
  });
});
