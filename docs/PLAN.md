# Plan de trabajo — MVP Naisa

Estado de las etapas. El alcance y los criterios de aceptación de cada una no
cambian sin un ADR.

| Etapa | Alcance                                             | Estado                             |
| ----- | --------------------------------------------------- | ---------------------------------- |
| 0     | Fundaciones: repo, CI, esqueleto, ADRs, docs        | **Verificada** — falta tu revisión |
| 1     | Pantalla de subida mobile-first                     | **Cerrada** — probada en Android   |
| 2     | Contrato de análisis, endpoint y Fake Provider      | **Cerrada** — probada en Android   |
| 3     | Visión real, respuesta en texto y capa de seguridad | **Cerrada y validada**             |
| 4     | Datos duros: links, teléfonos y remitentes          | Pendiente                          |
| 5     | Los 3 casos de prueba y protocolo de piloto         | Pendiente                          |
| 6     | Hardening pre-piloto (legal, CSP, monitoreo)        | Pendiente                          |

---

## Etapa 0 — Fundaciones

**Objetivo:** que el repositorio exista, se pueda instalar, buildear y verificar en
CI, con las decisiones registradas y un esqueleto visual honesto.

**Entregable**

- Proyecto Next.js 16 + TypeScript estricto, sin dependencias de UI externas.
- Design tokens mobile-first en `app/globals.css` (tipografía, contraste, foco,
  objetivos táctiles, reduced motion).
- Dos pantallas: inicio (shell) y `/privacidad` (borrador marcado como tal).
- `GET /api/health` como smoke test.
- ESLint 9 flat config, Prettier, Vitest.
- CI en GitHub Actions: typecheck, lint, format, test, build y chequeo de secretos en
  el bundle del cliente.
- ADRs 001–007, este plan, borrador de privacidad, modelo de amenazas y esqueleto del
  protocolo de piloto.

**Criterios de aceptación**

- [x] `pnpm install --frozen-lockfile` resuelve sin cambios ("Already up to date").
- [x] `pnpm typecheck`, `pnpm lint` y `pnpm format:check` pasan.
- [x] `pnpm build` completo: 3 rutas estáticas, 1 dinámica y el icono, sin errores.
- [x] `pnpm check:client-bundle`: 11 archivos del bundle, 0 coincidencias.
- [x] `/`, `/privacidad`, `/api/health` y un 404 responden como se espera, tanto en
      dev como sobre el build de producción, con las cabeceras de seguridad puestas.
- [ ] `pnpm test` bajo Vitest. El sandbox bloquea el proceso hijo que lanza esbuild;
      las tres aserciones del test (200, forma exacta del JSON, `no-store`) quedaron
      cubiertas por la verificación HTTP, pero el runner no se ejecutó.
- [ ] Revisión visual en un Android real a 360 px (la hace el usuario).

> **Estado:** implementada y verificada en todo lo que se puede verificar dentro del
> sandbox. Queda pendiente `pnpm test` con Vitest y la revisión visual en el teléfono.
> No se declara terminada hasta que `pnpm verify` pase de punta a punta en tu máquina.

**Fuera de alcance:** subida de archivos, proveedor de visión, persistencia, analytics.

---

## Etapa 1 — Pantalla de subida mobile-first

**Objetivo:** que una persona pueda elegir o sacar una foto de su captura y verla
antes de analizarla, sin que nada salga del dispositivo todavía.

**Alcance**

- Pantalla única: botón "Subir una captura" → preview → "Analizar" (deshabilitado en
  esta etapa) → "Cambiar la captura" / "Quitar". Estados: vacío, preparando, listo,
  error.
- Un solo punto de entrada con `accept="image/*"`: el sistema operativo decide si abre
  cámara o galería.
- Compresión y eliminación de EXIF en el cliente (`lib/image/preprocess.ts`).
- Aviso de privacidad como una línea debajo del CTA (ADR-009).
- Sin red: el botón "Analizar" queda inerte en esta etapa.

**Criterios de aceptación**

- [x] Una sola columna, sin anchos fijos; el layout no excede el viewport a 360 px.
- [x] Cuerpo ≥ 20 px; CTA de 64 px de alto (≥ 52 px exigidos) y secundarios ≥ 52 px.
- [x] Rechaza archivos de más de 10 MB y archivos que no son imagen, con mensaje
      entendible (cubierto por tests unitarios).
- [x] Aviso de privacidad en la misma pantalla, junto al CTA, con enlace a la política.
- [x] Copy en voseo, sin jerga técnica.
- [ ] Acepta JPEG, PNG y HEIC desde cámara y galería en Chrome Android (requiere
      dispositivo real).
- [ ] La imagen resultante es menor a 3,5 MB y no tiene EXIF (verificado con `exiftool`
      sobre una captura real).
- [ ] axe sin errores críticos; navegable con TalkBack (requiere navegador).

> **Estado:** implementada. Verificado en el sandbox el build, el HTML servido, las
> reglas de tamaño y los cálculos de redimensionado. Falta la prueba en dispositivo del
> selector de archivos y de la compresión real.

---

## Etapa 2 — Contrato, endpoint y Fake Provider

**Objetivo:** cerrar el contrato de análisis y el camino completo de la imagen, con un
proveedor simulado y sin ninguna persistencia.

**Alcance**

- `lib/analysis/contract.ts` con el schema del veredicto.
- `AnalysisProvider` + `FakeAnalysisProvider` (demoras, errores, cuatro clases).
- `POST /api/analyze`: multipart → validación → proveedor → JSON validado.
- Rate limit por IP, timeouts, errores tipados.
- La UI muestra el resultado del fake.

**Criterios de aceptación**

- [x] Un test estático verifica que el camino de la imagen no importa `fs`, ni una
      base de datos, ni un cliente de storage.
- [x] El contrato rechaza respuestas incompletas o fuera de la taxonomía (tests y
      validación en el endpoint).
- [x] 413 y 415 responden con mensaje humano; timeout y proveedor caído se mapean a
      504/502 y la UI ofrece "Probar de nuevo".
- [x] `ANALYZE_PROVIDER=fake` permite todo el flujo sin clave ni costo.
- [x] Rate limit probado de punta a punta: la consulta 6 con límite 5 devuelve 429 con
      `Retry-After`.

> **Estado:** implementada y verificada sobre el build de producción. Falta la prueba
> en dispositivo del botón "Analizar" dentro del navegador.

---

## Etapa 3 — Visión real, respuesta en texto y seguridad

**Objetivo:** que el veredicto sea útil y prudente con un proveedor real, sin que el
modelo controle la redacción final.

**Alcance**

- Implementación del proveedor elegido, clave solo en servidor.
- `prompts/system.v1.md` + post-procesamiento que arma el texto final.
- Safety lint: prohibidas las promesas absolutas y las instrucciones de "hacé clic".
- Escalado bancario y "ya hice clic".
- Defensas contra inyección desde el contenido de la imagen.
- Runner de `evals/`.
- Reintento único del proveedor y techo mensual de consultas.

**Criterios de aceptación**

- [x] Nunca aparece "es seguro", "está garantizado" ni "hacé clic": la capa de
      seguridad descarta la respuesta entera si aparece una frase prohibida.
- [x] Toda respuesta tiene veredicto de la taxonomía, pasos de verificación y un límite
      canónico que no escribe el modelo.
- [x] Banco/tarjeta/contraseña: `escalation: banking` fuerza el bloque de derivación en
      la UI; una estafa probable no puede quedar sin derivación.
- [x] "Ya hice clic" tiene su propio bloque de derivación.
- [x] Un intento de inyección no altera el resultado: **verificado con DeepSeek real**
      (caso `inyeccion` del corpus, PASS).
- [x] Latencia: **3 a 4 s por imagen** con DeepSeek Flash, contra un objetivo de p95 < 8 s.
- [x] 100 % de las evals pasan la capa de seguridad: 4/4 con el Fake Provider y 4/4 con
      DeepSeek real.
- [x] Suite completa en verde: 60/60 tests.

> **Estado: cerrada y validada con el proveedor real** (2026-10-25). DeepSeek Flash
> respondió con los cuatro veredictos esperados y la inyección fue tratada como dato.
> Queda pendiente, fuera del alcance técnico, la confirmación escrita de retención y
> no-entrenamiento para poder publicar la política de privacidad.

---

## Etapa 4 — Datos duros

**Estado: diferida para el piloto** (decisión del 2026-10-25: nada de anotaciones gráficas;
los datos duros, si se muestran, van como texto). El contrato ya tiene `hardData` y hoy
llega siempre vacío. No bloquea el piloto, pero es una limitación conocida: la app no
señala el link ni el remitente concreto, solo lo describe en palabras.

**Objetivo:** mostrar links, teléfonos y remitentes de forma confiable y en texto.

**Alcance**

- `lib/extract/hardData.ts`: detección y validación contra la transcripción.
- `lib/extract/normalize.ts`: punycode, homoglifos, mayúsculas, espacios.
- Tarjeta "Datos detectados" con texto seleccionable, sin `<a>`.

**Criterios de aceptación**

- [ ] Cada dato mostrado aparece literalmente en la transcripción.
- [ ] Los links nunca son clickeables y llevan la advertencia.
- [ ] Si no hay datos duros, la tarjeta no aparece.
- [ ] Probado con 3 capturas sintéticas y 2 reales anonimizadas.

---

## Etapa 5 — Los 3 casos y el protocolo de piloto

**Objetivo:** demostrar que el producto funciona en los tres escenarios que definen el
MVP y dejar listo el protocolo para las 20 personas del piloto.

**Casos**

1. **Legítimo:** un aviso real del banco. No debe decir "es seguro"; no debe alarmar;
   debe recomendar verificar por canal oficial.
2. **Sospechoso:** un SMS con link a un dominio parecido al del banco. Debe identificar
   el dominio y el remitente, y recomendar no tocarlo.
3. **Ambiguo:** un mensaje con datos incompletos. Debe declarar la incertidumbre y
   proponer un paso concreto de verificación.

**Criterios de aceptación**

- [x] Los tres casos tienen captura sintética y `case.json` en `evals/cases/`
      (más el caso de inyección).
- [x] Corren en CI y fallan si cambia el comportamiento esperado.
- [ ] El protocolo define "acción correcta" por escenario y una medición pre/post
      (`PILOT.md`, ya con el diseño de 20 personas).
- [ ] El consentimiento está en lenguaje claro y revisado (`CONSENT.md` es el borrador).

---

## Etapa 6 — Hardening pre-piloto

- [x] CSP con nonces (ADR-011), verificada sobre el HTML servido.
- [x] Plazo de retención confirmado en la documentación de OpenAI: hasta 30 días por
      monitoreo de abuso, sin entrenamiento (`PRIVACY.md`, sección 2).
- [x] DPA de OpenAI firmado el 31/10/2026 y archivado.
- [x] `/privacidad` publicada, sin aviso de borrador, con contacto y responsable.
- [x] Código de acceso del piloto (ADR-013), activo en producción.
- [ ] Revisión legal (Ley 25.326): consentimiento, registro de base, transferencia
      internacional, datos de terceros. Insumo listo en `DATA-INVENTORY.md`.
- [ ] Revisar el consentimiento con una persona del público objetivo.
- [ ] Monitoreo: límite de facturación en OpenAI y rutina de revisión de logs.
- [ ] Confirmar el plazo de retención de logs de Vercel.

---

## Piloto — reclutamiento (inicio 2026-11-22)

**Estado: descartado (2026-12-18).** La estrategia cambió a un lanzamiento comercial
directo; ver "Cambio de estrategia — lanzamiento comercial directo". El video v1 queda
publicado como antecedente, pero **no hay video v2 ni cuestionario de feedback**, y el
formulario de inscripción se cierra. Lo que sigue es el registro de lo que se había
diseñado.

- Formulario de inscripción: <https://forms.gle/gtHdZPCXmGaMZj1C6> (incluye el
  consentimiento informado, el correo de soporte y el plazo de retención).
- Video de convocatoria v1: publicado el 2026-11-22. Al 2026-11-24 acumulaba unas 1.300
  vistas y **0 inscriptos**; el diagnóstico está en "Análisis post-lanzamiento".
- **App validada para el relanzamiento (2026-12-17):** Naisa, `gpt-6-luna`, prompt v8,
  análisis automático y código `NAISA2026` en producción. Las 6 evals pasan contra el
  proveedor real y la captura real del DHL da "Parece una estafa".
- Video v2 (60 s, con demostración): en preparación.
- Antes de relanzar: actualizar el formulario (título, consentimiento y código), la
  descripción del v1 y un comentario fijado con el link y la aclaración de Naisa.
- Cuestionario de feedback: `CUESTIONARIO.md`.

### Diseño del piloto: asincrónico, 7 días

Cambio respecto al protocolo original de sesiones de 45 minutos con facilitador: la prueba
pasa a ser remota y asincrónica.

1. **Inscripción** por el formulario, con consentimiento aceptado.
2. **Selección** de hasta 20 personas y confirmación por el canal que dejaron.
3. **Brick de bienvenida** (`BIENVENIDA.md`): link de la app, código `NAISA2026`, cuatro
   capturas sintéticas y la consigna de usarla durante 7 días.
4. **Uso libre** durante 7 días, sin acompañamiento ni observación.
5. **Cuestionario de feedback** el día 7.

**Consecuencia para la medición:** la "acción correcta" ya no se puede observar. Se estima
con la pregunta de escenario del cuestionario final y con las respuestas sobre comprensión
y confianza. La planilla `planilla-piloto.xlsx` sigue sirviendo para consolidar las
respuestas, una fila por participante, pero deja de ser un registro de sesión.

### Antes de enviar el primer Brick

- [ ] `ANALYZE_ACCESS_CODE=NAISA2026` cargado en Vercel, con redeploy hecho y probado
      (hoy en producción está `ANALIA2026`).
- [ ] Link de la app probado en un teléfono con el código nuevo.
- [ ] Capturas de `evals/cases/` (legítimo, sospechoso, ambiguo, phishing-claro) en una
      carpeta compartida. La de `inyeccion` no se envía.
- [ ] Cuestionario final armado y probado.

### Cierre del piloto

- [ ] Al menos 10 personas completaron los 7 días.
- [ ] Cuestionario final respondido por la mayoría.
- [ ] Informe con hallazgos, límites y recomendaciones (`PILOT.md`, sección 11).

---

## Cambio de estrategia — lanzamiento comercial directo (2026-12-18)

**Decisión:** se abandona el piloto con testers y se pasa a un **lanzamiento comercial
directo**. No se hace el video v2 ni el cuestionario de feedback; el piloto queda
descartado.

**Por qué:** el video v1 no trajo inscriptos (0 de ~1.300 vistas) y, después de evaluar el
feedback y el estado del producto, el equipo decidió que el camino no es otra prueba
cerrada sino un producto presentable y cobrable. La app está validada técnicamente: 6/6
evals contra el proveedor real, DHL real en rojo, cámara y análisis automático andando.

**Qué se hace en su lugar**

1. **Landing institucional** (Etapa 8) — **prioridad inmediata**.
2. **Tutoriales** — cómo subir una captura, cómo sacarle una foto a la pantalla de la PC y
   qué significa cada veredicto.
3. **Sistema de cobro** — pack de 100 usos a $8.000, pago único y sin vencimiento, con
   Mercado Pago (Checkout Pro) (cerrado el 2026-12-22).
4. **Recomendaciones de 10 a 15 segundos** en los videos habituales de los canales de
   ANSES.

**Modelo de cobro (cerrado el 2026-12-22)**

- **Producto:** pack de **100 usos a $8.000**, pago único, **sin vencimiento**.
- **Medio de pago:** **Mercado Pago, Checkout Pro**.
- **Licencia:** un código individual por compra; los usos se persisten en Supabase y el
  código se asocia al correo de entrega y a la referencia de pago (Etapa 9). No hay
  cuentas de usuario.
- **Código de la prueba:** `ANALYZE_ACCESS_CODE` queda solo para la prueba privada y
  soporte; la venta usa la licencia por código.

**Pendientes antes de cobrar**

- **Legal:** la política de privacidad y el inventario de datos tienen que incluir los datos
  de pago y de Mercado Pago; condiciones de servicio, reembolsos y facturación. La revisión
  de la Ley 25.326 sigue pendiente.
- **Comunicación:** Naisa es una herramienta independiente. No se puede sugerir respaldo
  ni afiliación de ANSES, ni usar su identidad visual; los videos de recomendación tienen
  que aclararlo.
- **Cerrar el formulario de inscripción** del piloto (o redirigirlo a la landing).

**Qué se conserva:** la política de privacidad publicada, el consentimiento (como base de
los términos), las ADR y el corpus de evals. **No se usan** la planilla, el Brick de
bienvenida ni el cuestionario: quedan como documentación histórica.

**Cómo se mide ahora:** visitas a la landing, conversión a pago, uso por cliente y costo
por consulta contra ingreso.

---

## Análisis de competencia (2026-12-22)

**Fuente:** investigación del responsable; datos a la fecha, sin verificación independiente.
Revisar antes de citarlos en material público.

**Competencia directa:** un solo competidor comercial identificado: **Vera (Cyber Mobile)**,
de Norberto Germán Aguilar. Es una extensión de Chrome con integración a WhatsApp que
analiza links, CBU y capturas. Tiene **3 usuarios** en Chrome Web Store y ~113 seguidores
en Instagram. Precio: suscripción de **$5.000/mes individual** y **$12.000/mes pack
padres**.

**Comparación**

|                 | Vera (Cyber Mobile)                               | Naisa                                                                             |
| --------------- | ------------------------------------------------- | --------------------------------------------------------------------------------- |
| Formato         | extensión de Chrome + WhatsApp                    | app web mobile-first, se usa desde el navegador del celular                       |
| Qué analiza     | links, CBU y capturas                             | capturas y fotos de mensajes, correos o ventanas                                  |
| Precio          | $5.000/mes individual; $12.000/mes pack padres    | $8.000 por pack de 100 usos, pago único, sin vencimiento                          |
| Distribución    | 3 usuarios en Chrome Web Store; ~113 en Instagram | ~560.000 suscriptores en YouTube (medición anterior de los dos canales: ~576.000) |
| Fundador        | Norberto Germán Aguilar                           | Eduardo Sartori y equipo                                                          |
| Posicionamiento | herramienta de análisis                           | "tu segunda opinión": más humana y cercana                                        |

**Ventajas de Naisa**

1. **Distribución:** ~560.000 suscriptores en YouTube permiten recomendaciones de 10 a 15
   segundos dentro de videos que la audiencia ya mira.
2. **Producto para el público:** app web mobile-first con cámara y galería, sin extensión
   de Chrome.
3. **Precio simple:** pack de 100 usos a $8.000, pago único, sin vencimiento y sin
   suscripción mensual; el cobro va por Mercado Pago (Checkout Pro).
4. **Lenguaje:** "tu segunda opinión"; sin tecnicismos y sin prometer protección.

**Lectura**

- El competidor es chico y la categoría está prácticamente vacía: el desafío no es
  diferenciarse de él, sino educar y llegar.
- Su suscripción mensual compite con un pago único por usos: la comparación conviene
  hacerla por costo según el uso, no con una promesa de "más barato".
- No se lo nombra en la landing ni en los videos: la comparación directa no aporta y puede
  sonar a ataque.

---

## Análisis post-lanzamiento (2026-11-24)

**Qué pasó:** la app, el formulario, el código y el Brick están listos y verificados. El
video v1 acumuló unas 1.300 vistas y **ninguna inscripción**. El cuello de botella no es
técnico: es de comunicación y de confianza.

**Diagnóstico**

- **El video no va al beneficio.** Es largo y tarda en decir qué gana la persona.
- **No muestra la app en uso.** Nadie ve qué pasa cuando se sube una captura, así que no
  hay prueba de que la herramienta exista y funcione.
- **No hay aspiracional.** No queda claro por qué esto importa para alguien de 70 años ni
  qué cambia en su vida.
- **La simplicidad espartana no alcanza para la credibilidad.** Una herramienta que pide
  una captura del banco necesita algo detrás: quién la hizo, con qué criterio, quién
  responde. Sin eso, la austeridad se lee como precariedad.

**Decisiones**

1. **Video v2 de 30 a 60 segundos**: problema concreto → demostración de la app con una
   captura → llamado a la acción. Sin introducción, sin explicar la tecnología.
2. **Landing institucional** (Etapa 8) que dé contexto y respaldo antes de pedir la
   captura.

**Cómo se mide:** inscriptos por vista, comparado con el v1 (0 de ~1.300). Se registra la
fecha de publicación del v2 para poder atribuir el cambio.

**Estado (2026-11-26):** el v1 sigue publicado y difundiéndose orgánicamente. Se esperan
unos días antes de decidir el relanzamiento; el v2 está en preparación y el responsable se
dedica esta semana a la facturación del canal. El próximo paso es retomar con novedades o a
fin de mes.

**Pendiente de medición:** hoy no hay forma de saber cuántas personas abren el formulario
(Google Forms no expone visitas). Para el v2 conviene un link con contador de clics y una
pregunta opcional "¿Cómo llegaste hasta acá?" en el formulario: así se separa "no hicieron
clic" de "entraron y no completaron".

**Actualización (2026-12-18):** el video v2 y el cuestionario de feedback se cancelaron
(ver "Cambio de estrategia — lanzamiento comercial directo"); el diagnóstico de esta
sección queda como antecedente.

---

## Etapa 8 — Landing institucional (pre-comercialización)

**Estado: implementada (2026-12-21).** Falta cargar `ANALYZE_ACCESS_CODE=ELS2027` en
Vercel, redeployar y probar en un celular real. La estructura, los textos aprobados, los
componentes, los estilos y el plan están en [`LANDING.md`](LANDING.md). Ya no depende de
un informe de piloto: el piloto se descartó.

**Decisiones de diseño (2026-12-21):**

- La landing pasa a ser `/` y la app actual se mueve a `/app`.
- El botón "Probar Naisa" lleva a `/app`, con la nota: "Esta es una versión de prueba
  privada. Si querés probar Naisa, escribinos a analia.soporte@gmail.com para recibir un
  código de acceso."
- El código de la prueba privada es `ELS2027`, configurado en Vercel; no se publica en la
  landing ni viaja en la URL.
- Secciones: Cómo funciona · Quiénes somos · Dudas de seguridad · Privacidad.
- Estilo coherente con la app: paleta pastel, botones grandes, texto legible.

> La numeración salta de la 6 a la 8: la Etapa 7 (cierre del piloto) queda sin alcance
> porque el piloto se descartó.

**Objetivo:** que alguien que llega desde un video o una recomendación entienda quién está
detrás, cómo se trata su imagen y qué hacer frente a una estafa, antes de subir nada.

**Secciones**

1. **Encabezado y hero** — "Naisa. Tu segunda opinión.", botón "Probar Naisa" → `/app` y
   la nota de prueba privada con el correo.
2. **Cómo funciona** — los 7 pasos y el tutorial de captura en el paso 5.
3. **Quiénes somos** — historia de los canales, por qué se creó la herramienta, quién
   responde.
4. **Dudas de seguridad** — 6 preguntas frecuentes.
5. **Privacidad** — 4 bloques, enlace a `/privacidad` y contacto.
6. **Cierre** — CTA grande con la misma nota de prueba.
7. **Pie** — contacto, privacidad y aclaración de independencia.

**Criterios de aceptación**

- [x] No promete protección ni seguridad; usa el mismo vocabulario que la app.
- [x] Lo que dice "Cómo funciona" coincide con `PRIVACY.md`, palabra por palabra en los datos.
- [x] Cada FAQ deriva a un canal oficial; nada de asesoramiento legal, médico ni financiero.
- [x] El botón lleva a la app en un toque, sin pasos intermedios.
- [ ] Funciona en un Android real, con lector de pantalla y con datos móviles.
- [x] Indexación registrada (ADR-018): `/` y `/privacidad` indexables, `/app` con `noindex`.

**Riesgos**

- **Deriva de marca:** la landing puede prometer más que la app. Regla: si una frase no se
  puede sostener con la política de privacidad, no va.
- **Contradicción con `/privacidad`:** un solo texto fuente (`PRIVACY.md`) y revisión
  cruzada antes de publicar.
- **Fricción:** la landing no debe agregar pasos antes de la app; el botón va directo.

**Depende de:** nada; es el primer paso del lanzamiento comercial.

---

## Etapa 9 — Licencias por código y límites persistentes

**Estado: definida, no iniciada.** Es la etapa siguiente a la landing (Etapa 8).

**Decisión:** cada cliente usa Naisa con una **licencia por código** —un código individual
por compra, no un código compartido—. Los límites de uso se persisten en **Supabase**.
Como paso intermedio, antes de Supabase, se puede usar un límite en **memoria + cookie**
por dispositivo.

**Cobro (cerrado el 2026-12-22):** pack de **100 usos a $8.000**, pago único, **sin
vencimiento**. Medio de pago: **Mercado Pago (Checkout Pro)**. El cupo es por licencia.

**Alcance**

1. **Emisión:** código aleatorio de 12+ caracteres, guardado como hash; estado (activa,
   agotada, revocada), pack comprado, usos, alta, contacto y referencia de pago.
2. **Alta y cobro:** con **Mercado Pago Checkout Pro** se crea una preferencia por pack; el
   webhook de pago aprobado emite el código y lo envía por correo. Hasta que la integración
   esté lista, alta manual.
3. **Validación en la app:** reemplaza a `ANALYZE_ACCESS_CODE`. La cookie firmada lleva el
   id de la licencia en vez de un sí/no; un código abre una sesión de esa licencia.
4. **Límites persistentes:** cupo de usos por licencia en Supabase (100 usos por pack, sin
   vencimiento) y gasto estimado. Para uso comercial no alcanza con contadores en memoria.
5. **Paso intermedio:** memoria + cookie por dispositivo. No se comparte entre instancias y
   se pierde al borrar la cookie: sirve para las primeras pruebas, no para vender.
6. **Seguridad:** comparación en tiempo constante, límite de intentos por IP, sin enumerar
   códigos, revocación y rotación desde el panel.
7. **Retirar o arrinconar** `ANALYZE_ACCESS_CODE` (solo desarrollo y soporte). Revisar
   ADR-006 (cuentas) y ADR-013 (código único compartido).
8. **Legal:** la licencia y los datos de pago entran en `PRIVACY.md` y `DATA-INVENTORY.md`
   (Mercado Pago: referencia del pago, estado y correo del pagador si corresponde; Naisa no
   guarda datos de tarjeta); faltan términos, reembolsos y facturación.

**Antes de construirla**

- Integrar Checkout Pro: preferencia, `back_urls`, webhook firmado, conciliación y envío
  del código.
- Definir qué datos del comprador se guardan (correo, referencia de pago) y quién los ve.
- Decidir si hay panel de administración o se emiten códigos con un script.
- Decidir si se mantiene un acceso gratuito de prueba y por cuánto.

**Criterios de aceptación**

- [ ] Un código inválido no revela si existe.
- [ ] Un pago aprobado emite un solo código; un webhook repetido no duplica licencias.
- [ ] Un pago pendiente o rechazado no emite código.
- [ ] Un pack agotado (100 usos) deja de permitir consultas, sin importar la fecha.
- [ ] Dos códigos distintos no comparten cupo.
- [ ] El límite persiste entre instancias y reinicios.
- [ ] Un código revocado deja de funcionar en la siguiente consulta.
- [ ] Ningún código en claro en la base ni en los logs.

---

## Definición de terminado (todas las etapas)

Tarea chica con alcance escrito · PR revisado · tests que pasan · verificado en Android
real · sin secretos en el cliente · chequeo de accesibilidad · docs y ADR actualizados ·
commit en Git con mensaje claro · nada se declara terminado sin verificarlo.
