# Brick de bienvenida — texto para testers

> **No se usa en la estrategia actual (2026-12-18):** el piloto se descartó y no se envían
> Bricks. Queda como material histórico.

> Mensaje que se envía a cada persona seleccionada, junto con las cuatro capturas
> sintéticas. Está escrito para leerse en el celular: párrafos cortos, voseo, sin jerga.
> No promete protección ni seguridad.

## Antes de enviarlo (checklist del responsable)

- [ ] `ANALYZE_ACCESS_CODE` en Vercel vale **`NAISA2026`** y el deploy está hecho.
      Si sigue en `NAISA-TEST`, el código del correo no entra.
- [ ] El link de la app está probado en un teléfono real, con el código nuevo.
- [ ] Las capturas están en una carpeta compartida (mejor que adjuntos: los filtros de
      correo bloquean ZIP y algunos adjuntos).
- [ ] Se usan las capturas de `evals/cases/`: `legitimo`, `sospechoso`, `ambiguo` y
      `phishing-claro`. **La de `inyeccion` no se manda**: está diseñada para romper el
      sistema, no para una persona.
- [ ] El cuestionario final está listo y se envía el día 7.

## Asunto

**Bienvenido/a a la prueba de Naisa: tus primeros pasos**

Alternativas: "Tu código de acceso a Naisa" · "Empezamos: 7 días para probar Naisa"

## Cuerpo

Hola [nombre]:

Gracias por sumarte a la prueba de Naisa. Somos un equipo chico y tu mirada nos ayuda a
entender si la herramienta se entiende y sirve.

**Qué vas a hacer**

Durante 7 días vas a usar Naisa cuando te llegue un mensaje que te haga dudar. No hace
falta que la uses todos los días ni que cambies tus costumbres: probala cuando aparezca
la duda.

**Cómo entrar**

1. Abrí este link en el celular: [LINK DE LA APP]
2. Cuando te pida el código, escribí: **NAISA2026**
3. Listo. La sesión queda abierta por 7 días en ese teléfono.

**Qué probar**

Te dejamos cuatro capturas de ejemplo. Son inventadas: no tienen datos reales de nadie.

- un aviso legítimo,
- un mensaje sospechoso,
- un mensaje incompleto,
- un correo de una empresa de envíos que es una estafa.

Subí cada una y leé la respuesta con calma. Después, si querés, probá con una captura
tuya. Si es de tu banco, tapá los datos antes de subirla.

**Qué mirar** (nos sirve que lo anotes)

- ¿Se entendió el veredicto?
- ¿Te dijo algo que no sabías?
- ¿Te quedaste con dudas después de leerlo?
- ¿Te dio confianza o desconfianza?

**Importante**

- No tiene costo y no hay que instalar nada.
- No subas contraseñas, códigos ni datos de tarjetas. Naisa nunca te los va a pedir.
- Nosotros no guardamos tus capturas. La imagen se envía al proveedor que la analiza, que
  no la usa para entrenar y la conserva hasta 30 días. Está todo explicado en
  [LINK DE LA APP]/privacidad.
- Si algo no anda, escribinos a analia.soporte@gmail.com y te respondemos.

**Al final**

El día 7 te vamos a mandar un cuestionario corto, de 5 minutos. Con eso cerramos la
prueba.

Gracias de nuevo.

[Nombre]
Naisa

## Versión corta para WhatsApp

> Hola [nombre], gracias por sumarte a la prueba de Naisa. Durante 7 días podés usar la
> app cuando te llegue un mensaje que te haga dudar.
>
> Link: [LINK] · Código: NAISA2026
>
> Te dejo cuatro capturas de ejemplo (son inventadas). Subilas una por una y leé la
> respuesta. Si algo no anda, escribime a analia.soporte@gmail.com.
>
> El día 7 te mando un cuestionario corto. ¡Gracias!

## Reglas de redacción (para futuras versiones)

- Nada de "te va a proteger", "es seguro" ni "100 % confiable".
- No pedir contraseñas, códigos ni datos de tarjetas, ni siquiera como ejemplo.
- El código va en mayúsculas y sin espacios, tal como se escribe en la app.
- Un solo link de la app; la privacidad siempre enlazada.
- El mensaje no lleva adjuntos pesados: las capturas van por carpeta compartida.
