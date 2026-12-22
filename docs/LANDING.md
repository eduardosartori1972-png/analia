# Landing institucional — plan e implementación

> **Estado: implementada (2026-12-21).** Falta cargar `ANALYZE_ACCESS_CODE=ELS2027` en
> Vercel, redeployar y probar en un celular. Los textos finales viven en
> `lib/content/landing.ts`; este documento conserva el plan, las decisiones editoriales y
> los criterios de aceptación.

## 1. Decisiones cerradas

- **Rutas:** la landing pasa a ser `/` y la app actual se mueve a `/app`. `/privacidad`
  queda como está.
- **Botón de acceso:** "Probar Naisa" → `/app`. Debajo, el texto fijo:
  "Esta es una versión de prueba privada. Si querés probar Naisa, escribinos a
  analia.soporte@gmail.com para recibir un código de acceso."
- **Código de la prueba:** `ELS2027`, configurado en Vercel
  (`ANALYZE_ACCESS_CODE`). **No se publica en la landing ni viaja en la URL del botón**:
  el botón va a `/app`, donde la puerta pide el código. Un código en la URL es público y
  queda en el historial y en los logs.
- **Secciones:** Cómo funciona (camino de tutoriales) · Quiénes somos · Dudas de seguridad ·
  Privacidad. **Orden actualizado el 2026-12-22:** primero qué hace la app, después quién
  está detrás, para reducir la fricción. Más encabezado, hero, cierre con CTA y pie.
- **Estilo:** la misma paleta y tipografía de la app (verde profundo, fondos pastel,
  cuerpo de 20 px, botones de 64 px). Sin animaciones, sin imágenes decorativas
  pesadas, sin terceros.
- **Tono:** institucional y de confianza. No es una página de venta agresiva.

## 2. Textos aprobados

> Se implementan tal cual, salvo los puntos de la revisión editorial (sección 3), que
> requieren aprobación.

### 2.1 Hero (propuesta armada con los textos dados)

- **Título:** Naisa. Tu segunda opinión.
- **Subtítulo:** Una herramienta simple que te da una segunda opinión cuando te llega un
  mensaje que te hace dudar. Subí una captura o sacá una foto, y Naisa te dice si ve
  señales de estafa, en palabras simples, y qué conviene hacer.
- **Botón:** Probar Naisa → `/app`
- **Nota debajo del botón:** Esta es una versión de prueba privada. Si querés probar Naisa,
  escribinos a analia.soporte@gmail.com para recibir un código de acceso.
- **Línea de confianza:** No hace falta instalar nada. No guardamos tus capturas.

### 2.2 Quiénes somos

> Somos un grupo de personas que crea contenido para ayudar a los adultos mayores en varias
> plataformas. Gracias a la gente que nos apoyó, llegamos a más de medio millón de
> personas: lo que hoy llamamos la generación Silver.
>
> Pero un día nos dimos cuenta de que no alcanzaba con informar. Empezamos a ver cada vez
> más casos de estafas y hackeos que afectaban a nuestros seguidores. El ciberataque al
> PAMI, que expuso los datos de millones de jubilados, fue la gota que colmó el vaso.
> Decidimos que teníamos que hacer algo más.
>
> Así nació Naisa. No somos un antivirus. No somos una empresa de seguridad. Somos una
> herramienta simple que te da una segunda opinión cuando te llega un mensaje que te hace
> dudar. Subís una captura de pantalla (o sacás una foto), y Naisa te dice si ve señales de
> estafa o no, en palabras simples, y qué conviene hacer.
>
> No somos infalibles. Naisa no reemplaza tu criterio ni el de tu familia. Pero es una capa
> extra de claridad, hecha por personas que llevan años acompañando a los adultos mayores.
>
> Naisa. Tu segunda opinión.

> **Contexto de mercado (interno, 2026-12-22; no se publica).** El único competidor
> comercial identificado es una extensión de Chrome con muy poca tracción (3 usuarios) y
> suscripción mensual ($5.000 individual / $12.000 pack padres). Las ventajas de Naisa son
> de distribución y producto: ~560.000 suscriptores en YouTube, app web mobile-first, pack
> de 100 usos a $8.000 (pago único, sin vencimiento; Mercado Pago Checkout Pro) y un
> posicionamiento más humano ("tu segunda opinión").
> Ver `PLAN.md` → "Análisis de competencia".
>
> **Implicancia para este texto:** "Quiénes somos" no nombra ni compara con nadie. El
> diferencial se cuenta con la historia propia, el lenguaje simple y la aclaración de que
> no somos un antivirus ni una empresa de seguridad. Nada de ataques, precios ni promesas
> en la página.

### 2.3 Cómo funciona

**Paso 1: ¿Te llegó un mensaje raro?**
Si te llegó un mensaje que no esperabas, no lo borres. Naisa te ayuda a entender si tiene
señales de estafa.

**Paso 2: Subí una captura o sacá una foto**
Entrá a Naisa, tocá "Subir una captura" (si ya tenés la imagen guardada) o "Sacar una
foto" (si el mensaje está en la pantalla de la compu o en otro celular).

**Paso 3: Naisa analiza**
Naisa mira la imagen y te dice si ve señales de estafa o no. Tarda unos segundos.

**Paso 4: Leé el veredicto**
Vas a ver un veredicto en color: verde (no veo señales de estafa), amarillo (hay señales
sospechosas), rojo (parece una estafa) o gris (no puedo saber si es segura). Cada uno viene con una
explicación y una recomendación de qué hacer.

**Paso 5: ¿No sabés cómo sacar una captura?**
Si no sabés cómo sacar una captura, en Naisa hay un tutorial. Y si el mensaje está en la
compu o en otro celular, sacale una foto con la cámara.

**Paso 6: Consultalo con alguien de confianza**
Si tenés dudas, mostrale el resultado a alguien de tu familia o a un contacto que sepa de
computadoras. Naisa es una segunda opinión, no un reemplazo del criterio.

**Paso 7: Si el veredicto fue rojo o amarillo, no toques nada**
Si el veredicto fue rojo o amarillo, no toques el link ni compartas datos. Verificá por el
canal oficial de la empresa o institución.

### 2.4 Dudas de seguridad

**¿Qué hago si me piden un código por mensaje?**
Nunca compartas un código que te llegue por mensaje, ni siquiera con alguien que diga ser
de tu banco o de ANSES. Las empresas legítimas nunca te piden códigos por WhatsApp, SMS o
correo.

**¿Cómo sé si un link es falso?**
Desconfiá de los links que te llegan por mensaje y no esperabas. Antes de tocar, fijate si
el dominio coincide con el de la empresa (por ejemplo, anses.gob.ar o dhl.com). Si no estás
seguro, escribí la dirección vos mismo en el navegador.

**¿Qué hago si me llegó un mensaje de un banco?**
No toques el link ni respondas. Abrí la app del banco desde el ícono de tu teléfono (no
desde el mensaje) y fijate si hay algún aviso. Si no encontrás nada, llamá al número que
figura en el dorso de tu tarjeta.

**¿Naisa me protege de todas las estafas?**
No. Naisa te da una segunda opinión, pero no es infalible. Si el veredicto es verde, igual
verificá por tu cuenta si tenés dudas. Si es rojo, no toques nada y consultá por el canal
oficial.

**¿Puedo usar Naisa si no sé sacar una captura de pantalla?**
Sí. En Naisa hay un tutorial que te explica cómo hacerlo. Y si el mensaje está en la compu
o en otro celular, podés sacarle una foto con la cámara.

**¿Naisa guarda mis capturas?**
No. La captura viaja a un proveedor que la analiza y la elimina en un plazo máximo de 30
días. La copia original queda en tu teléfono. No guardamos tus capturas en nuestros
servidores.

### 2.5 Privacidad

**No tenés que crear una cuenta.**
Para usar Naisa no necesitás crear una cuenta, ni dar tu nombre, ni tu DNI. En esta versión
de prueba, el código de acceso se pide por correo. Cuando Naisa se pueda comprar, el pago
lo va a procesar un medio de pago; Naisa no recibe ni guarda los datos de tu tarjeta.

**No guardamos tus capturas.**
No hay cuentas, no hay perfiles y no hay historial de lo que consultaste. No asociamos las
consultas a tu nombre. Naisa no guarda tus capturas en sus servidores.

**Las capturas se conservan hasta 30 días.**
La imagen viaja a un proveedor que la analiza, no la usa para entrenar modelos y la conserva
hasta 30 días para monitoreo de abuso; puede conservarla más si la ley lo exige. Después se
borra. La copia original queda en tu teléfono.

**Tu criterio es tuyo.**
Naisa no reemplaza tu juicio ni el de tu familia. Es una capa extra de claridad. Si tenés
dudas, siempre consultá con alguien de confianza o por el canal oficial.

**¿Tenés más dudas?**
Escribinos a analia.soporte@gmail.com y te respondemos.

## 3. Revisión editorial (aplicada el 2026-12-21)

Las propuestas 1 a 3 y 5 a 8 se aplicaron en `lib/content/landing.ts`. La propuesta 4
(FAQ 6) se mantuvo con el texto original por decisión del responsable: "la elimina en un
plazo máximo de 30 días". La propuesta 9 queda para cuando exista el cobro.

| #   | Dónde           | Texto actual                                              | Cambio propuesto                                                                                                                  | Por qué                                                                                                                         |
| --- | --------------- | --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Paso 1          | "Naisa te ayuda a entender si es seguro o no."            | "Naisa te ayuda a entender si tiene señales de estafa."                                                                           | La app nunca dice "es seguro"; el máximo es "no veo señales". Evita prometer un veredicto binario.                              |
| 2   | Paso 4          | "Verde…, amarillo… o rojo…"                               | Agregar "o gris (no pude analizarla)".                                                                                            | La app tiene cuatro veredictos; el gris es frecuente con capturas cortadas o ilegibles.                                         |
| 3   | Paso 7 (título) | "Compartilo con Naisa"                                    | "Si el veredicto fue rojo o amarillo, no toques nada."                                                                            | El título no se corresponde con el texto y suena a compartir el mensaje con la app.                                             |
| 4   | FAQ 6           | "la elimina en un plazo máximo de 30 días"                | **Mantenido** por decisión del responsable (psicología del lenguaje: "elimina" transmite una acción concreta).                    | `PRIVACY.md` habla de hasta 30 días; la política completa cubre la excepción legal.                                             |
| 5   | Privacidad 1    | "…(que te llega después del pago). No sabemos quién sos." | "En esta prueba, el código se entrega por correo. No te pedimos nombre, DNI ni datos de tarjeta para usarla."                     | El pago no existe todavía (Etapa 9); si escriben por el código, sabemos su correo.                                              |
| 6   | Privacidad 2    | "No guardamos tus datos… Cada consulta es anónima."       | "No guardamos tus capturas ni un historial de consultas; no hay cuentas ni perfiles." + "No asociamos las consultas a tu nombre." | Se guardan correos de la prueba, logs de Vercel y la app registra veredicto y latencia. "No guardamos tus datos" no es literal. |
| 7   | Privacidad 3    | Título "Las capturas se eliminan en 30 días"              | "Las capturas se conservan hasta 30 días".                                                                                        | Igual que 4: la política habla de retención máxima, no de una eliminación garantizada.                                          |
| 8   | Privacidad      | Falta la promesa central y el enlace al detalle           | Agregar "no la usa para entrenar modelos" y "La política completa está en /privacidad".                                           | Es la promesa que sostiene el producto y debe coincidir con `PRIVACY.md`; el detalle legal va en la política.                   |
| 9   | Privacidad      | "No te identificás para comprar"                          | Cuando exista el cobro: "El pago lo procesa [medio]; Naisa no recibe ni guarda datos de tu tarjeta."                              | Hoy no hay compra; cuando exista, el procesador conoce los datos de pago aunque Naisa no los pida.                              |

**Afirmaciones verificadas (2026-12-21):** los canales suman ~576.000 suscriptores
(414.000 + 161.000), así que "más de medio millón" es correcto. El ciberataque al PAMI
ocurrió en agosto de 2023 y afectó a ~5 millones de afiliados.

## 4. Rutas y metadatos

| URL           | Qué es                                  | Indexación          |
| ------------- | --------------------------------------- | ------------------- |
| `/`           | landing institucional                   | `index, follow`     |
| `/app`        | app actual (puerta + subida + análisis) | `noindex, nofollow` |
| `/privacidad` | política vigente                        | `index, follow`     |

- **Ruta `app/app/page.tsx`** para `/app`: es el `app/page.tsx` de hoy movido tal cual.
- **Metadatos:** quitar `robots: noindex` del layout raíz; declarar robots por página. La
  landing usa `title: { absolute: "Naisa — tu segunda opinión" }` para no duplicar la
  plantilla "%s · Naisa"; la app usa `title: "Usar Naisa"` y `noindex`.
- **Dominio:** `naisa.app` (o el actual) para `metadataBase`, Open Graph y canonical. Se
  configura por una variable de servidor (`SITE_URL`) para no hardcodearlo; el dominio
  queda pendiente de confirmación.
- **CSP:** no cambia. El middleware ya cubre todas las rutas. La landing es un server
  component con `export const dynamic = "force-dynamic"`, igual que la app, porque el
  nonce de la CSP se genera por request (ADR-011).
- **Enlaces internos:** la landing usa `Link` de Next para `/app` y `/privacidad`;
  volver al inicio desde la app y la política lleva a `/`.
- **Links viejos:** cualquier enlace a `/` que exista (video v1, mensajes) cae en la
  landing; desde ahí se llega a la app en un clic.

## 5. Componentes y archivos

```
app/
  page.tsx                    landing (server component, metadata index)
  app/
    page.tsx                  app actual (se mueve desde app/page.tsx)
  privacidad/
    page.tsx                  sin cambios de estructura
components/landing/
  landing-header.tsx          marca + navegación por anclas
  landing-hero.tsx            título, subtítulo, CTA y nota de prueba privada
  landing-about.tsx           Quiénes somos
  landing-how.tsx             los 7 pasos + tutorial de captura (details)
  landing-faq.tsx             preguntas frecuentes (details)
  landing-privacy.tsx         los 4 bloques + contacto
  landing-cta.tsx             cierre con el CTA grande
  landing-footer.tsx          contacto, privacidad, independencia
  landing.module.css          estilos propios de la landing
lib/
  content/
    landing.ts                textos tipados (pasos, FAQs, bloques de privacidad, sobre)
```

- Todo es **server component**: no hay estado en el cliente. Los desplegables usan
  `<details>/<summary>` y funcionan sin JavaScript.
- La página `/` arma la composición; cada sección recibe su `id` para las anclas
  (`#quienes-somos`, `#como-funciona`, `#dudas`, `#privacidad`) con `scroll-margin-top`.
- El contenido vive en `lib/content/landing.ts` (arrays tipados), no repartido en JSX: así
  se testea sin DOM y se evita la deriva de textos.
- El tutorial de captura es un `<details>` dentro de "Cómo funciona" (Paso 5). Texto a
  validar: en Android, botones de encendido y volumen abajo; en iPhone, botón lateral y
  volumen arriba; después "Subir una captura" → galería. Si el mensaje está en la compu,
  "Sacar una foto". Deja de ser una promesa vacía en el paso 5.
- La landing no usa imágenes propias en la primera versión (solo el icono de la app); no
  hay logos de bancos, ANSES ni empresas.

## 6. Estilos

Se reutiliza la base de `globals.css` (tokens y clases `.button`, `.hint`, `.wordmark`,
`.sr-only`). Se agrega `components/landing/landing.module.css` con clases propias, todas
usando los tokens existentes:

- **Paleta:** `--color-bg #f7f4ee` (crema), `--color-brand #0a4a3c` (verde profundo),
  `--color-brand-strong #07382d`, `--color-text #1b1a17`, `--color-text-muted #5b564d`,
  bordes `#ded7c9`. Fondos pastel por sección: verde menta `#eef4f1`, crema `#fdf8ee` y
  blanco. Un acento pastel para la nota de prueba (`#fff8ec`).
- **Tipografía:** la del sistema, igual que la app. Cuerpo 20 px; h1 `clamp(2.25rem, 8vw,
3.1rem)`; h2 1.75 rem; pasos con número grande; texto de apoyo mínimo 16 px.
- **Botones:** `.button` (verde, mínimo 64 px de alto) para "Probar Naisa"; en la banda de
  cierre sobre fondo verde, variante clara (fondo blanco, texto verde). Un solo ancla
  primaria por pantalla (ADR-009): hero y cierre comparten el mismo destino.
- **Secciones:** una columna, `max-width` ~ 64ch, padding vertical amplio, separación por
  fondos pastel suaves y líneas de borde. Sin sombras fuertes ni animaciones.
- **FAQ:** `<details>` con `<summary>` en negrita y un indicador "+" por CSS; abierto con
  borde verde suave.
- **Accesibilidad:** contraste ≥ 4.5:1, foco visible (ya existe en `globals.css`), skip
  link del layout, títulos jerárquicos (un solo h1), objetivos táctiles ≥ 52 px, y probar
  con lector de pantalla y zoom al 200 %. Sin scroll horizontal a 360 px.
- **Sin cookies, sin píxeles, sin fuentes externas.** Si más adelante se agrega medición,
  tiene que ser sin cookies ni datos personales y se documenta en `PRIVACY.md`.

## 7. Plan de implementación

1. **Validar la revisión editorial (sección 3)** y los datos a verificar; confirmar dominio
   y `SITE_URL`. Sin eso, se implementa el texto actual.
2. **Contenido:** crear `lib/content/landing.ts` con los textos finales (pasos, FAQs,
   privacidad, quiénes somos, hero). Test unitario: sin "es seguro", "te protegemos",
   "100 %", "garantizado"; con el correo y los cuatro veredictos.
3. **Mover la app a `/app`:** mover `app/page.tsx` → `app/app/page.tsx`; agregar metadata
   `Usar Naisa` + `robots noindex`; quitar el `robots` global del layout; actualizar los
   links que apuntan a `/` (privacidad, pie de la app). **La landing y el movimiento van
   en el mismo commit**: no debe haber un estado intermedio con `/` vacío.
4. **Componentes y estilos:** header, hero, cómo funciona + tutorial, quiénes somos, FAQ,
   privacidad, cierre y pie; `landing.module.css`.
5. **Página `/`:** composición, `metadata` (title, description, OG, canonical, robots
   index), `dynamic = "force-dynamic"`; enlazar `/app` y `/privacidad`.
6. **Tests y verificación:** `typecheck`, `lint`, `format`, `build`,
   `check:client-bundle`; correr el build y verificar por HTTP que `/` responde 200 con
   las cuatro secciones y `href="/app"`, que `/app` responde 200 y tiene `noindex`, que
   `/privacidad` sigue viva, que la CSP tiene nonce y que no aparece "AnalIA". Revisar a
   360 px, con JavaScript desactivado y con lector de pantalla.
7. **Operación:** cargar `ANALYZE_ACCESS_CODE=ELS2027` en Vercel y redeployar; probar
   `/app` con ese código; compartir la URL de la landing (no la de `/app`) en los videos.
8. **Documentación:** ADR-018 (landing en `/`, app en `/app`, metadatos), actualizar PLAN
   (Etapa 8), HANDOFF, README y este documento.

**Orden de commits recomendado:** contenido + tests; movimiento de rutas + landing;
docs. Un solo deploy al final.

## 8. Checklist antes de publicar

- [x] Revisión editorial aprobada y datos verificados.
- [x] Texto de la nota de prueba privada exacto, con el correo enlazado.
- [ ] `ELS2027` cargado en Vercel y probado en el celular. (El código no aparece en la
      landing.)
- [x] `/` responde y lleva a `/app`; `/app` pide el código.
- [x] `/app` con `noindex`; `/` con `index`.
- [x] `/privacidad` coincide con lo que dice la landing.
- [x] Sin "es seguro", "protege", "100 %", "garantizado".
- [x] Tutorial de captura visible en el paso 5.
- [x] Aclaración de independencia en el pie (sin ANSES, bancos ni empresas).
- [ ] Probado en Android real a 360 px, con JavaScript apagado y lector de pantalla.
- [x] Links viejos a `/` caen en la landing sin error.
- [x] Documentación actualizada y commit con mensaje claro.

## 9. Decisiones resueltas (2026-12-21)

1. **Dominio:** `naisa.app`. Se configura con `SITE_URL` (por defecto
   `https://naisa.app`).
2. **Indexación:** `/` y `/privacidad` se indexan; `/app` no (ADR-018).
3. **Tutorial:** dentro de "Cómo funciona" (paso 5).
4. **Publicación:** ahora, con la nota de prueba privada.
5. **Historia:** "más de medio millón" (canales ~576.000) y el ataque al PAMI (agosto de
   2023, ~5 millones de afiliados) confirmados. El canal no se nombra en los textos.
