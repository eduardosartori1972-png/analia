# Landing institucional — plan y textos

> **Estado: plan, sin código.** Es el primer entregable del lanzamiento comercial
> (Etapa 8). Este documento define qué se va a construir y con qué texto; la
> implementación se hace después.

## 1. Objetivo

Que una persona que llega desde un video, una recomendación o una búsqueda entienda, en
menos de un minuto:

1. qué hace Naisa y qué no hace;
2. quién está detrás y por qué existe;
3. qué pasa con su captura;
4. que puede usarla sin instalar nada.

La landing no vende: presenta. Tiene que leerse como una institución, no como un anuncio.
El botón de usar la app está, pero no es el único contenido.

## 2. Público

- **Principal:** adultos mayores argentinos que vieron una recomendación de 10–15 segundos
  en un canal que ya siguen.
- **Secundario:** un familiar más joven que quiere pasarle la herramienta a su mamá o a su
  papá. Por eso el texto tiene que poder leerse en voz alta.

## 3. Reglas de contenido

- Nada de "es seguro", "te protegemos", "100 % confiable", "garantizado" ni "no hay
  riesgo". Naisa no protege: ayuda a mirar.
- No se usan capturas reales. Solo las sintéticas de `evals/cases/`, si se muestran.
- No se sugiere respaldo ni afiliación de ANSES, bancos, Correo, DHL ni ningún organismo.
- No se da asesoramiento legal, médico ni financiero: se deriva al canal oficial.
- Nada de "urgente" ni de contadores; la persona puede leer con calma.
- Contacto visible: `analia.soporte@gmail.com`.
- Texto en voseo, frases cortas, sin jerga. Si aparece "phishing", se explica en la misma
  frase o no aparece.

## 4. Estructura (una sola página)

```
Encabezado:   Naisa · Quiénes somos · Cómo funciona · Dudas · [Abrir Naisa]
Hero:         título + subtítulo + CTA + línea de confianza
1. Quiénes somos
2. Cómo funciona
3. Dudas de seguridad (preguntas frecuentes + guías breves)
4. Cierre: CTA grande
Pie: contacto · privacidad · aclaración de independencia
```

### Encabezado

Naisa a la izquierda; a la derecha los tres enlaces y el botón "Abrir Naisa" (discreto).
En el celular, el botón es lo único que se ve además del nombre: los enlaces pasan a una
lista corta debajo del hero o a una línea desplegable.

### Hero

**Título:** Antes de tocar, mirá qué ve Naisa.

**Subtítulo:** Naisa te ayuda a entender si un mensaje, un correo o una ventana tiene
señales de estafa. Te explica qué ve, en palabras simples, y qué conviene hacer. No decide
por vos.

**Botón primario:** Abrir Naisa → `/app`

**Enlace secundario:** Conocer cómo funciona → ancla de la sección 2

**Línea de confianza:** No hace falta instalar nada. No guardamos tus capturas.

### 1. Quiénes somos

**Título:** Quiénes somos

**Texto:**

> Naisa nació de algo que escuchamos todo el tiempo: "me llegó un mensaje, ¿será verdad?".
> Las estafas por mensaje crecieron y las personas mayores son el blanco más elegido. Pero
> la duda no se responde con una alarma más.
>
> [HISTORIA — completar: hace cuánto se trabaja el tema en el canal, qué se cuenta, qué se
> repite en los comentarios, por qué se decidió crear la herramienta.]
>
> Naisa la hace [NOMBRE / EQUIPO] y responde [NOMBRE]. Es un proyecto independiente: no
> pertenece a ningún banco, empresa de envíos ni organismo público.
>
> Si algo no anda o tenés una duda, escribinos a analia.soporte@gmail.com.

**Nota:** los corchetes son hechos que hay que completar. No inventar antigüedad ni
número de seguidores.

### 2. Cómo funciona

**Título:** Cómo funciona

**Tres pasos:**

1. **Subí una captura o sacale una foto a la pantalla.** Podés usar una captura guardada
   en el celular o, si el mensaje está en la compu, sacarle una foto con la cámara.
2. **Naisa la analiza.** Un modelo de visión lee la imagen y busca señales de estafa.
3. **Leé qué ve y qué conviene hacer.** Te da un veredicto, las razones y pasos concretos.
   El primer paso siempre es una acción segura.

**Recuadro de privacidad:**

> **Qué pasa con tu captura**
> No queda guardada en Naisa. Para analizarla se envía cifrada a OpenAI (Estados Unidos),
> que no la usa para entrenar modelos y la conserva hasta 30 días por prevención de abuso.
> La copia original queda en tu teléfono. No guardamos el texto que aparece en la imagen ni
> un historial de lo que consultaste.
> [Leer la política de privacidad →] (/privacidad)

**Línea de cierre:** Naisa no pide contraseñas, códigos de seguridad ni datos de tarjeta.
Nunca.

### 3. Dudas de seguridad

**Título:** Dudas de seguridad

**Entrada:** Preguntas frecuentes y guías cortas para mirar un mensaje dudoso con calma.

**Preguntas frecuentes** (cada una se abre con `<details>`, sin JavaScript):

- **¿Naisa me dice si un mensaje es seguro?**
  No. Naisa no puede confirmar que algo sea legítimo desde una captura. Te dice si ve
  señales de estafa y qué conviene verificar. El límite va siempre en la respuesta.
- **¿Qué hago si ya hice clic o di mis datos?**
  Llamá al banco por el número que figura en el dorso de tu tarjeta, pedí que bloqueen la
  cuenta y cambiá la contraseña desde otro dispositivo. No borres el mensaje: sirve para
  la denuncia.
- **¿Qué pasa con mi captura?**
  Se envía cifrada al proveedor de visión para el análisis. No se guarda en Naisa, no se
  usa para entrenar y la copia original queda en tu teléfono. Está explicado en
  [Privacidad](/privacidad).
- **¿Se puede usar desde la computadora?**
  Sí. Y si el mensaje está en la pantalla de la compu, sacale una foto con el celular.
- **¿Hay que instalar algo?**
  No. Se usa desde el navegador del celular o de la compu.
- **¿Naisa reemplaza a mi banco?**
  No. Naisa no opera, no bloquea cuentas ni habla con tu banco. Si es de tu banco, abrí su
  app desde el ícono de tu teléfono, no desde el mensaje.
- **¿Puedo confiar en lo que dice?**
  Naisa puede equivocarse. Por eso siempre te propone verificar por un canal oficial.
- **¿Quién está detrás de Naisa?**
  [Quiénes somos](#quienes-somos), con nombre y contacto.
- **¿Cómo se usa por primera vez?**
  [COMPLETAR según licencia: hoy se entra con un código que se entrega a cada persona.]

**Guías breves** (cuatro tarjetas, una o dos frases cada una; el texto completo se puede
ampliar después en `/seguridad/...`):

1. **El link que parece del banco pero no lo es.** Cómo mirar el dominio, sin tocar el
   link.
2. **Nunca te van a pedir un código de seguridad.** Ni el banco, ni un familiar, ni
   "soporte técnico".
3. **"Hola mamá, cambié de número".** Por qué un número nuevo y un pedido de código es una
   estafa conocida.
4. **El paquete retenido que pide una tasa.** Por qué un envío no se paga por un botón.

### 4. Cierre

**Título:** Mirá el mensaje con calma.

**Texto:** Si te llegó algo que te hace dudar, subilo y leé qué ve Naisa. No hace falta
entender de tecnología.

**Botón primario:** Abrir Naisa → `/app`

**Enlace secundario:** ¿Tenés dudas antes de empezar? Escribinos →
mailto:analia.soporte@gmail.com

**Recuadro de licencia (según momento del lanzamiento):**

- Mientras no esté el cobro: "Para usar Naisa necesitás un código de acceso. Escribinos y
  te contamos cómo conseguirlo."
- Con el cobro (Etapa 9): "Naisa se usa con una licencia. Consegui la tuya." + botón a la
  compra.

### Pie

- Naisa · [año].
- Contacto: analia.soporte@gmail.com.
- [Privacidad](/privacidad).
- "Naisa es una herramienta independiente. No pertenece a ningún banco, empresa de envíos
  ni organismo público."

## 5. Cómo se conecta con la app

**Rutas propuestas**

| URL              | Qué es                           | Indexación                 |
| ---------------- | -------------------------------- | -------------------------- |
| `/`              | landing institucional            | indexar cuando se publique |
| `/app`           | la app actual (cámara, análisis) | `noindex`                  |
| `/privacidad`    | política vigente                 | indexar                    |
| `/seguridad/...` | guías breves (más adelante)      | indexar                    |

- La app se mueve de `/` a `/app`. El contenido es el mismo; solo cambia la ruta.
- Los links viejos a `/` (video v1, mensajes) llevan a la landing; desde ahí se llega a la
  app en un clic. Es aceptable y se anota.
- El botón de compartir de los videos apunta a `/`. La app no debe ser la URL pública.
- La landing reutiliza los tokens de la app (`globals.css`): mismo verde, misma tipografía,
  mismos tamaños. No es un sitio aparte.
- El middleware de CSP con nonce ya cubre todas las rutas; la landing no necesita cambios
  de seguridad.
- El gate de la app (hoy `ANALYZE_ACCESS_CODE`) sigue igual. Cuando exista la licencia por
  código (Etapa 9), el mismo lugar valida el código y la landing enlaza a la compra.
- El enlace de privacidad es el mismo `/privacidad`; no se duplica texto.

**Qué NO hace la landing**

- No incrusta la app en un iframe ni la copia.
- No agrega preguntas antes de abrir la app.
- No usa cookies de marketing ni píxeles de redes.

## 6. Requisitos técnicos

- Mobile-first a 360 px; texto de 20 px o más; botones de 52 px o más.
- Una sola columna; sin carruseles, sin animaciones, sin video embebido.
- Acordeones con `<details>/<summary>`: funcionan sin JavaScript.
- Sin analítica ni píxeles en la primera versión. Si se agrega medición, que no use cookies
  ni datos personales y se documenta en `PRIVACY.md`.
- Metadatos: `title` "Naisa — mirá el mensaje con calma", `description`, Open Graph.
- `robots: index` solo en `/`; la app queda `noindex` (hoy el layout lo marca para todo).
- Imágenes: solo las capturas sintéticas o ilustraciones propias; nada de logos de bancos
  ni de empresas.
- Revisión con lector de pantalla y con una persona del público objetivo antes de publicar.

## 7. Antes de codear: decisiones abiertas

1. **Dominio** (por ejemplo `naisa.com.ar`) y si la app queda en `/app` o en un subdominio.
2. **Historia y responsable:** hechos reales del canal y nombre de quien responde.
3. **Mencionar el canal** por su nombre o no.
4. **Estado del código/licencia:** ¿la landing se publica antes del cobro con "escribinos
   para conseguir un código", o espera a la Etapa 9?
5. **Indexación:** indexar la landing al publicar, o mantener `noindex` hasta el lanzamiento
   formal.
6. **Medición:** sin analítica (como la app) o con un contador sin cookies.
7. **Guías de seguridad:** dentro de la landing o como páginas `/seguridad/...` después.

## 8. Criterios de aceptación

- [ ] Se lee entera en un celular de 360 px, sin scroll horizontal.
- [ ] El hero dice qué hace y qué no hace Naisa en dos frases.
- [ ] El CTA "Abrir Naisa" lleva a `/app` en un toque.
- [ ] La sección de privacidad coincide con `PRIVACY.md`.
- [ ] Ninguna frase promete protección ni dice "es seguro"/"100 %".
- [ ] El pie aclara que es independiente (sin ANSES, bancos ni empresas).
- [ ] Funciona con JavaScript desactivado y con lector de pantalla.
- [ ] Las FAQs derivan a canales oficiales y no dan asesoramiento.
- [ ] `robots` correcto: `/` indexable, `/app` no.
- [ ] Sin capturas reales ni datos de terceros.
