import type { Metadata } from "next";
import Link from "next/link";

import { AccessGate } from "@/components/access-gate";
import { CaptureUploader } from "@/components/capture-uploader";

// La CSP usa un nonce por request (ADR-011): la página tiene que renderizarse en
// cada request para que sus scripts lleven el nonce de esta respuesta.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Usar Naisa",
  description: "Subí una captura o sacá una foto para que Naisa la analice.",
  // La app vive detrás de la puerta de acceso: no se indexa.
  robots: { index: false, follow: false },
};

export default function AppPage() {
  return (
    <>
      <header className="topbar">
        <Link className="wordmark" href="/">
          Naisa
        </Link>
        <span className="tag">Prueba privada</span>
      </header>

      <main id="contenido" className="shell">
        <p className="eyebrow">Asistente para adultos mayores</p>

        <h1>¿Esto es seguro?</h1>

        <p className="lead">
          Subí una captura de ese mensaje, correo o ventana que te hizo dudar. Te explico qué veo,
          en palabras simples, y qué conviene hacer.
        </p>

        <AccessGate>
          <CaptureUploader />
        </AccessGate>

        <p className="privacy-line">
          Naisa no guarda tus capturas: la copia original queda en tu teléfono.{" "}
          <Link href="/privacidad">Cómo cuidamos tus datos</Link>.
        </p>
      </main>

      <footer className="footer">
        <p>Naisa · Prueba privada</p>
        <nav aria-label="Enlaces del sitio">
          <Link href="/">Inicio</Link> · <Link href="/privacidad">Privacidad</Link>
        </nav>
      </footer>
    </>
  );
}
