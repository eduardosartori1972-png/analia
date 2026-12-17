import type { AnalysisProvider } from "../provider";
import { FailoverProvider } from "./chain";
import { FakeAnalysisProvider, parseFakeScenario } from "./fake";
import {
  createOpenAiCompatibleProvider,
  type ReasoningEffort,
  type TokenParam,
} from "./openai-compatible";

/**
 * Fábrica de proveedores. El resto del sistema no sabe cuál está activo.
 *
 * Primario:  ANALYZE_PROVIDER = fake | deepseek | openai
 * Respaldo:  ANALYZE_FALLBACK_PROVIDER = none | deepseek | openai
 *
 * El primario usa ANALYZE_API_KEY / ANALYZE_MODEL / ANALYZE_BASE_URL.
 * El respaldo usa ANALYZE_FALLBACK_API_KEY / _MODEL / _BASE_URL.
 * Ninguna de estas variables se expone al cliente.
 */

const DEFAULT_BASE_URL: Record<string, string> = {
  deepseek: "https://api.deepseek.com",
  openai: "https://api.openai.com/v1",
};

const DEFAULT_MODEL: Record<string, string> = {
  deepseek: "deepseek-flash",
  openai: "",
};

const TOKEN_PARAM: Record<string, TokenParam> = {
  deepseek: "max_tokens",
  openai: "max_completion_tokens",
};

/** `ANALYZE_REASONING_EFFORT`; si falta o no es válido, se usa "none". */
function readReasoningEffort(source: Source): ReasoningEffort | undefined {
  const raw = readEnv(source, "REASONING_EFFORT")?.trim().toLowerCase();
  if (raw === "none" || raw === "low" || raw === "medium" || raw === "high") return raw;
  return undefined;
}

type Source = "primary" | "fallback";

function readEnv(source: Source, suffix: string): string | undefined {
  const prefix = source === "fallback" ? "ANALYZE_FALLBACK_" : "ANALYZE_";
  return process.env[`${prefix}${suffix}`];
}

/**
 * Espacio para la respuesta. 4096 por defecto: alcanza para que el modelo
 * termine el JSON aunque arranque con una frase de más. El costo real depende
 * de lo que escriba, no del tope.
 */
function readMaxTokens(source: Source): number | undefined {
  const configured = Number(readEnv(source, "MAX_TOKENS") ?? "");
  return Number.isFinite(configured) && configured >= 256 ? configured : undefined;
}

function buildCloudProvider(id: string, source: Source): AnalysisProvider {
  const apiKey = readEnv(source, "API_KEY");
  if (!apiKey) {
    throw new Error(
      `Falta ${source === "fallback" ? "ANALYZE_FALLBACK_API_KEY" : "ANALYZE_API_KEY"} para el proveedor "${id}".`,
    );
  }

  const model = readEnv(source, "MODEL") ?? DEFAULT_MODEL[id] ?? "";
  if (!model) {
    throw new Error(`Falta el modelo para el proveedor "${id}" (${source}).`);
  }

  const baseUrl = readEnv(source, "BASE_URL") ?? DEFAULT_BASE_URL[id];
  if (!baseUrl) throw new Error(`Falta la URL base para el proveedor "${id}".`);

  return createOpenAiCompatibleProvider({
    name: id,
    baseUrl,
    apiKey,
    model,
    maxTokens: readMaxTokens(source),
    // Luna rechaza `max_tokens`; DeepSeek todavía espera el nombre viejo.
    tokenParam: TOKEN_PARAM[id] ?? "max_completion_tokens",
    // Solo OpenAI: clasificar una captura no necesita razonamiento profundo.
    reasoningEffort: id === "openai" ? (readReasoningEffort(source) ?? "none") : undefined,
  });
}

function buildProvider(id: string, source: Source): AnalysisProvider | null {
  switch (id) {
    case "fake":
      return new FakeAnalysisProvider(parseFakeScenario(readEnv(source, "FAKE_SCENARIO")));
    case "deepseek":
    case "openai":
      return buildCloudProvider(id, source);
    default:
      return null;
  }
}

/**
 * Devuelve el proveedor primario, envuelto en la cadena de respaldo si hay uno
 * configurado. Si el primario y el respaldo son el mismo, no se duplica.
 *
 * Un respaldo mal configurado no puede tumbar al primario: si falta su clave o
 * su modelo, se deshabilita con un aviso en los logs y se sigue con uno solo.
 */
export function getAnalysisProvider(): AnalysisProvider {
  const primaryId = (process.env.ANALYZE_PROVIDER ?? "fake").trim().toLowerCase();
  const fallbackId = (process.env.ANALYZE_FALLBACK_PROVIDER ?? "none").trim().toLowerCase();

  const primary = buildProvider(primaryId, "primary");
  if (!primary) throw new Error(`Proveedor de análisis no soportado: "${primaryId}".`);

  let fallback: AnalysisProvider | null = null;

  if (fallbackId !== "none" && fallbackId !== primaryId) {
    try {
      fallback = buildProvider(fallbackId, "fallback");
      if (!fallback) {
        console.error(`[analysis] respaldo "${fallbackId}" desconocido; se usa solo el primario.`);
      }
    } catch (error) {
      const detail = error instanceof Error ? error.message : "error desconocido";
      console.error(`[analysis] respaldo "${fallbackId}" deshabilitado: ${detail}`);
    }
  }

  return new FailoverProvider(fallback ? [primary, fallback] : [primary]);
}
