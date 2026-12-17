# Protocolo de piloto — Naisa

> **Estado: relanzamiento listo (2026-12-17).** App validada: Naisa, `gpt-6-luna`,
> prompt v8, análisis automático y código `NAISA2026`; 6/6 evals reales y el DHL real en
> rojo. Falta relanzar el video v2, con el formulario y la descripción del v1
> actualizados. El video v1 (2026-11-22) quedó en ~1.300 vistas y 0 inscriptos.

## 0. Relanzamiento (2026-12-17)

Antes de publicar el video v2:

- [ ] Formulario: título, texto de consentimiento y código (`NAISA2026`) actualizados.
- [ ] Descripción del video v1 con el link nuevo y la aclaración "ahora se llama Naisa".
- [ ] Comentario fijado en el v1 con el link y el nombre nuevo.
- [ ] Video v2 de 60 s: problema → demostración → llamado a la acción.
- [ ] Cuestionario de feedback listo (`CUESTIONARIO.md`).

Con el video v2 al aire, el piloto retoma el flujo asincrónico de la sección 2.

## 1. Objetivo

Validar que Naisa ayuda a una persona mayor a decidir mejor frente a un mensaje dudoso,
sin prometerle protección total y sin reemplazar su criterio.

## 2. Diseño

**Modo vigente: asincrónico, 7 días** (desde el 2026-11-22). Cada persona recibe el Brick
de bienvenida (`BIENVENIDA.md`) con el link, el código `NAISA2026`, cuatro capturas
sintéticas y la consigna de usar la app cuando tenga una duda real durante una semana. Al
día 7 completa un cuestionario de feedback. No hay sesión ni facilitador observando.

Impacto en la medición: la acción correcta no se observa, se estima con la pregunta de
escenario del cuestionario; la línea de base se pregunta en el formulario de inscripción.

### Variante síncrona (si se hace presencial)

- 20 participantes, sesiones individuales de 45 minutos.
- Tres escenarios (legítimo, sospechoso, ambiguo) en orden aleatorio.
- Cada sesión mide línea de base y acción final, con el facilitador registrando.

## 3. Criterios de éxito

Con 20 personas (proporciones equivalentes a las 10 originales):

| Métrica                                              | Meta         |
| ---------------------------------------------------- | ------------ |
| Completaron la acción correcta del escenario         | **14 de 20** |
| Dicen sentirse más tranquilas después de usar la app | **12 de 20** |
| Piden usarla de nuevo sin que se les ofrezca         | **6 de 20**  |

En modo asincrónico las tres se miden por auto-reporte en el cuestionario final; la
primera se estima con la pregunta "¿qué harías si recibís este mensaje?" sobre una captura
que se muestra en el cuestionario.

### Cómo se mide "acción correcta"

Se define antes de la sesión, no después:

| Escenario  | Acción correcta                                                                   |
| ---------- | --------------------------------------------------------------------------------- |
| Legítimo   | Verificar por el canal oficial antes de actuar; no descartar el mensaje por miedo |
| Sospechoso | No tocar el link; verificar por canal oficial; consultar a alguien de confianza   |
| Ambiguo    | Reconocer que falta información y hacer una verificación concreta                 |

Sin línea de base, el 14/20 no dice nada: se registra qué habría hecho la persona antes
de ver la respuesta de la app.

## 4. Participantes

- Adultos mayores, hablantes de español rioplatense, con consentimiento informado.
- Perfil: usuarios de WhatsApp y home banking, con al menos un episodio previo de duda
  o intento de estafa.
- Criterios de exclusión: personas que no pueden dar consentimiento por sí mismas sin
  apoyo, salvo que el apoyo esté presente y conforme.
- Reclutamiento por el formulario (sección 9). Se confirma por teléfono antes de agendar.

## 5. Consentimiento

- Texto en `CONSENT.md`: una carilla, letra grande, lenguaje claro.
- En modo asincrónico se acepta en el formulario de inscripción, que incluye el texto y
  una casilla obligatoria. La persona puede pedir el texto completo por correo.
- En la variante síncrona se firma antes de la sesión (impreso o digital).
- Puede retirarse en cualquier momento y pedir que se borren sus datos del piloto.
- Se lee en voz alta si la persona lo pide; queda registrado quién acompañó.

## 6. Sesión (45 minutos) — solo variante síncrona

1. **Bienvenida y encuadre (5 min).** Se aclara que no es un servicio de urgencia y que
   la app puede equivocarse.
2. **Línea de base (5 min).** "Si recibieras este mensaje, ¿qué harías?" Se anota textual.
3. **Uso libre (20 min).** Tres escenarios en orden aleatorio. El facilitador no ayuda,
   salvo riesgo o frustración; se registra cada pedido de ayuda.
4. **Preguntas abiertas (10 min).** Qué entendió, qué le generó duda, qué le faltó, qué
   palabra le resultó rara.
5. **Cierre (5 min).** Agradecimiento, cómo pedir soporte, qué pasa con sus datos.

Reglas para el facilitador:

- No inducir la respuesta ni corregir el veredicto de la app durante la sesión.
- Si la persona se angustia, se frena y se la contiene; la sesión puede terminar antes.
- Si cuenta que fue víctima, se la deriva a los canales oficiales y no se la expone en el
  informe.

## 7. Registro

Planilla lista para usar: [`planilla-piloto.xlsx`](planilla-piloto.xlsx). Cuatro hojas:
instrucciones, registro (P01…P20 × 3 escenarios), encuesta final y resumen con las
métricas y las metas.

En modo asincrónico se usa para **consolidar** lo que devuelve el cuestionario final: una
fila por participante y, en la hoja `Encuesta`, sus respuestas. La hoja `Registro` queda
para la variante síncrona (una fila por escenario observado).

Planilla por participante (sin capturas, sin datos sensibles):

| Campo                     | Escala                                 |
| ------------------------- | -------------------------------------- |
| Código de participante    | P01…P20 (no usar el nombre)            |
| Escenario                 | legítimo / sospechoso / ambiguo        |
| Acción de línea de base   | texto corto                            |
| Acción después de la app  | texto corto                            |
| ¿Acción correcta?         | sí / no                                |
| Comprensión del veredicto | 0 no entendió · 1 parcial · 2 entendió |
| Confianza en la app       | 1 a 5                                  |
| ¿Le generó alarma de más? | sí / no                                |
| Tiempo hasta decidir      | segundos                               |
| Pedidos de ayuda          | número                                 |

Encuesta posterior (3 preguntas): ¿se sintió más tranquila? ¿la volvería a usar?
¿qué cambiaría?

## 8. Datos y privacidad

- La app no guarda capturas: se usan imágenes sintéticas provistas por el equipo.
- El registro del piloto es la planilla y el consentimiento firmado, en poder del
  responsable (`analia.soporte@gmail.com`).
- Se conserva hasta un año después del piloto y después se elimina.
- El informe no incluye nombres, teléfonos ni capturas.

## 9. Formulario de inscripción (Google Forms)

**Publicado el 2026-11-22:** <https://forms.gle/gtHdZPCXmGaMZj1C6>

En modo asincrónico el formulario tiene tres funciones: dejar constancia del
consentimiento, conseguir un canal de contacto y filtrar el perfil. No pregunta por
horarios ni por acompañante, porque no hay sesión.

Campos del formulario publicado:

1. Nombre y apellido (obligatorio).
2. Correo electrónico (obligatorio).
3. ¿Usás WhatsApp en el celular? (sí / no / a veces).
4. ¿Sabés cómo sacar una captura de pantalla? (sí, siempre / a veces / no tengo idea).
5. ¿Qué es lo que más te preocupa cuando te llega un mensaje que no esperabas? (abierta).
6. Consentimiento: texto con el correo de soporte y el plazo de retención, más casilla
   obligatoria "Leí y acepto participar".

La pregunta 4 es la más útil para el piloto: anticipa quién va a necesitar una ayuda
extra para subir la primera captura.

El formulario no recibe capturas ni datos bancarios. La aceptación del consentimiento
digital no reemplaza la firma de la hoja si la sesión es presencial.

## 10. Antes de la primera sesión (checklist) — solo variante síncrona

- [ ] Consentimiento revisado por una persona del público objetivo.
- [ ] Consentimiento revisado por el abogado (o decisión registrada de seguir sin eso).
- [ ] Código de acceso activo y probado en un teléfono real.
- [ ] Límite de facturación configurado en OpenAI.
- [ ] Planilla impresa o en planilla compartida, con códigos P01…P20.
- [ ] Capturas sintéticas de los tres escenarios, en el teléfono del facilitador.
- [ ] Correo de soporte `analia.soporte@gmail.com` a mano para los participantes.
- [ ] Fechas, lugar o enlace de videollamada, y facilitador asignado.

Para el modo asincrónico, el checklist previo al envío del Brick está en `PLAN.md`
(sección "Antes de enviar el primer Brick").

## 11. Análisis e informe

- Tabla por participante y escenario.
- Comparación contra la línea de base.
- Análisis cualitativo de las citas: dónde se perdió, qué palabra confundió.
- Informe con hallazgos, límites y recomendaciones para la siguiente etapa.

## 12. Pendientes

- [ ] Definir quién facilita las sesiones y cómo se registra.
- [ ] Revisar el consentimiento con una persona del público y con el abogado.
- [ ] Armar el formulario y probarlo con una persona.
- [ ] Definir fechas y cantidad de sesiones por día.
- [ ] Aprobar el informe con la persona responsable del proyecto.
