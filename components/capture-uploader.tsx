"use client";

import { useCallback, useEffect, useRef, useState, type ChangeEvent } from "react";

import { useAccessGate } from "@/components/access-gate";
import { AnalysisResult } from "@/components/analysis-result";
import { AnalysisClientError, isSessionExpired, requestAnalysis } from "@/lib/analysis/client";
import type { Analysis } from "@/lib/analysis/contract";
import { formatBytes } from "@/lib/image/geometry";
import { ImageError, prepareImage, type PreparedImage } from "@/lib/image/preprocess";

type Capture = { prepared: PreparedImage; previewUrl: string };

type AnalysisState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "done"; analysis: Analysis }
  | { status: "error"; message: string };

/**
 * Flujo completo de la captura: elegir, comprimir, previsualizar y analizar.
 * El análisis arranca solo al elegir la imagen; no hay paso de confirmación.
 */
export function CaptureUploader() {
  const access = useAccessGate();
  const [preparing, setPreparing] = useState(false);
  const [capture, setCapture] = useState<Capture | null>(null);
  const [captureError, setCaptureError] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<AnalysisState>({ status: "idle" });

  const galleryInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const objectUrlRef = useRef<string | null>(null);
  const captureRequestRef = useRef(0);
  const analysisRequestRef = useRef(0);

  const releaseUrl = useCallback(() => {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }
  }, []);

  useEffect(() => releaseUrl, [releaseUrl]);

  const analyzeBlob = useCallback(
    async (blob: Blob) => {
      const request = ++analysisRequestRef.current;
      setAnalysis({ status: "loading" });

      try {
        const { analysis: result } = await requestAnalysis(blob);
        if (request !== analysisRequestRef.current) return;
        setAnalysis({ status: "done", analysis: result });
      } catch (error) {
        if (request !== analysisRequestRef.current) return;

        // La sesión venció: en lugar de dejar un error sin salida, se vuelve a
        // mostrar la puerta de acceso con el campo enfocado.
        if (isSessionExpired(error)) {
          access?.relock("Tu sesión venció. Ingresá el código de nuevo.");
          return;
        }

        setAnalysis({
          status: "error",
          message:
            error instanceof AnalysisClientError
              ? error.message
              : "No pudimos analizar la imagen. Probá de nuevo en un rato.",
        });
      }
    },
    [access],
  );

  /**
   * Limpia el input antes de abrirlo: permite volver a elegir el mismo archivo y
   * evita tocar el input mientras se lee el que la persona acaba de elegir.
   * Galería y cámara son dos inputs distintos, pero comparten este camino.
   */
  const openPicker = useCallback((input: HTMLInputElement | null) => {
    if (!input) return;
    input.value = "";
    input.click();
  }, []);

  async function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    const request = ++captureRequestRef.current;
    setPreparing(true);
    setCaptureError(null);

    try {
      // Copia propia de los bytes antes de cualquier otra cosa. En Android, el
      // archivo que devuelve el selector puede quedar atado al proveedor de
      // contenido y fallar al decodificarse si el input se limpia o el selector
      // se cierra entre medio. Con el Blob en memoria, eso deja de importar.
      const bytes = await file.arrayBuffer();
      if (request !== captureRequestRef.current) return;

      const snapshot = new Blob([bytes], { type: file.type || "image/jpeg" });
      const prepared = await prepareImage(snapshot);
      if (request !== captureRequestRef.current) return;

      analysisRequestRef.current += 1; // descarta un análisis en curso
      releaseUrl();
      const previewUrl = URL.createObjectURL(prepared.blob);
      objectUrlRef.current = previewUrl;

      setCapture({ prepared, previewUrl });
      // Sin paso de confirmación: el análisis arranca apenas hay imagen.
      void analyzeBlob(prepared.blob);
    } catch (error) {
      if (request !== captureRequestRef.current) return;
      setCapture(null);
      setCaptureError(
        error instanceof ImageError
          ? error.message
          : "No pudimos preparar la imagen. Probá de nuevo.",
      );
    } finally {
      if (request === captureRequestRef.current) setPreparing(false);
    }
  }

  function remove() {
    captureRequestRef.current += 1;
    analysisRequestRef.current += 1;
    releaseUrl();
    setCapture(null);
    setCaptureError(null);
    setPreparing(false);
    setAnalysis({ status: "idle" });
  }

  const liveMessage = preparing
    ? "Preparando la imagen."
    : analysis.status === "loading"
      ? "Estoy mirando tu captura."
      : analysis.status === "done"
        ? "Análisis listo."
        : analysis.status === "error"
          ? "No pudimos analizar la imagen."
          : capture
            ? "Imagen lista."
            : "";

  return (
    <section className="uploader" aria-label="Agregar una captura">
      {/* Galería: el sistema operativo decide si muestra galería o el selector
          de archivos. Sin `capture`, no fuerza la cámara. */}
      <input ref={galleryInputRef} type="file" accept="image/*" onChange={handleChange} hidden />
      {/* Cámara: `capture="environment"` abre la cámara trasera directo en
          Android y en iOS. En escritorio el atributo se ignora y abre el
          selector de archivos, que es el comportamiento esperado. */}
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleChange}
        hidden
      />

      {/* Región viva permanente: el botón cambia de estado y el foco vuelve al
          body, así que el cambio se anuncia acá. */}
      <p className="sr-only" role="status">
        {liveMessage}
      </p>

      {preparing && (
        <>
          <button type="button" className="button" disabled aria-busy="true">
            <span className="spinner" aria-hidden="true" />
            Preparando la imagen…
          </button>
          <p className="hint">Estamos achicando la imagen para que ocupe menos espacio.</p>
        </>
      )}

      {!preparing && !capture && (
        <>
          {captureError && (
            <p className="uploader__error" role="alert">
              {captureError}
            </p>
          )}
          <button
            type="button"
            className="button"
            onClick={() => openPicker(galleryInputRef.current)}
          >
            {captureError ? "Elegir otra imagen" : "Subir una captura"}
          </button>
          <button
            type="button"
            className="button button--secondary"
            onClick={() => openPicker(cameraInputRef.current)}
          >
            Sacar una foto
          </button>
          <p className="hint">
            Si el mensaje está en la pantalla de la compu o en otro celular, sacale una foto. Si ya
            tenés la captura guardada, elegila.
          </p>
        </>
      )}

      {!preparing && capture && (
        <>
          <figure className="preview">
            {/* Blob local: no pasa por el optimizador ni por un CDN (ADR-007). */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="preview__image"
              src={capture.previewUrl}
              alt="Vista previa de la captura que elegiste"
            />
            <figcaption className="preview__meta">
              {capture.prepared.width} × {capture.prepared.height} px ·{" "}
              {formatBytes(capture.prepared.blob.size)}
            </figcaption>
          </figure>

          {analysis.status === "loading" && (
            <div className="uploader__actions">
              <button type="button" className="button" disabled aria-busy="true">
                <span className="spinner" aria-hidden="true" />
                Estoy mirando tu captura…
              </button>
              <p className="hint">Esto puede tardar unos segundos.</p>
            </div>
          )}

          {analysis.status === "error" && (
            <div className="uploader__actions">
              <p className="uploader__error" role="alert">
                {analysis.message}
              </p>
              <button
                type="button"
                className="button"
                onClick={() => {
                  if (capture) void analyzeBlob(capture.prepared.blob);
                }}
              >
                Probar de nuevo
              </button>
            </div>
          )}

          {analysis.status === "done" && <AnalysisResult analysis={analysis.analysis} />}

          <div className="uploader__secondary">
            <button
              type="button"
              className="button button--secondary"
              onClick={() => openPicker(galleryInputRef.current)}
            >
              Cambiar la captura
            </button>
            <button type="button" className="button-text" onClick={remove}>
              Quitar
            </button>
          </div>
        </>
      )}
    </section>
  );
}
