/**
 * Datos del sitio que no son texto de la landing. El dominio se puede pisar por
 * entorno (Vercel) sin tocar código.
 */

const DEFAULT_SITE_URL = "https://naisa.app";

export const SITE_URL = process.env.SITE_URL?.trim() || DEFAULT_SITE_URL;
export const SITE_NAME = "Naisa";
export const SITE_TITLE = "Naisa — tu segunda opinión";
export const SITE_DESCRIPTION =
  "Naisa te da una segunda opinión cuando te llega un mensaje que te hace dudar. " +
  "Subí una captura o sacá una foto y te decimos qué vemos, en palabras simples, y qué conviene hacer.";
