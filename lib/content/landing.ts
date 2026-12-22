/**
 * Textos de la landing institucional (Etapa 8). Viven acá, no en el JSX, para
 * poder testearlos y para que la landing y la política no se contradigan.
 *
 * Reglas al editar: nada de "es seguro", "te protegemos", "100 %" ni
 * "garantizado". El veredicto más tranquilizador es "no veo señales".
 */

export const CONTACT_EMAIL = "analia.soporte@gmail.com";

export const HERO = {
  eyebrow: "Asistente para adultos mayores",
  title: "Naisa. Tu segunda opinión.",
  subtitle:
    "Una herramienta simple que te da una segunda opinión cuando te llega un mensaje que te hace dudar. " +
    "Subí una captura o sacá una foto, y Naisa te dice si ve señales de estafa, en palabras simples, y qué conviene hacer.",
  ctaLabel: "Probar Naisa",
  ctaNoteBefore: "Esta es una versión de prueba privada. Si querés probar Naisa, escribinos a ",
  ctaNoteAfter: " para recibir un código de acceso.",
  trustLine: "No hace falta instalar nada. No guardamos tus capturas.",
} as const;

export const ABOUT_TITLE = "Quiénes somos";

export const ABOUT_PARAGRAPHS = [
  "Somos un grupo de personas que crea contenido para ayudar a los adultos mayores en varias plataformas. " +
    "Gracias a la gente que nos apoyó, llegamos a más de medio millón de personas: lo que hoy llamamos la generación Silver.",
  "Pero un día nos dimos cuenta de que no alcanzaba con informar. Empezamos a ver cada vez más casos de estafas y " +
    "hackeos que afectaban a nuestros seguidores. El ciberataque al PAMI, que expuso los datos de millones de jubilados, " +
    "fue la gota que colmó el vaso. Decidimos que teníamos que hacer algo más.",
  "Así nació Naisa. No somos un antivirus. No somos una empresa de seguridad. Somos una herramienta simple que te da " +
    "una segunda opinión cuando te llega un mensaje que te hace dudar. Subís una captura de pantalla (o sacás una foto), " +
    "y Naisa te dice si ve señales de estafa o no, en palabras simples, y qué conviene hacer.",
  "No somos infalibles. Naisa no reemplaza tu criterio ni el de tu familia. Pero es una capa extra de claridad, " +
    "hecha por personas que llevan años acompañando a los adultos mayores.",
];

export const ABOUT_TAGLINE = "Naisa. Tu segunda opinión.";

export const STEPS_TITLE = "Cómo funciona";

export type LandingStep = {
  title: string;
  body: string;
  /** En el paso 5 se cuelga el tutorial de captura. */
  withTutorial?: boolean;
};

export const STEPS: LandingStep[] = [
  {
    title: "¿Te llegó un mensaje raro?",
    body: "Si te llegó un mensaje que no esperabas, no lo borres. Naisa te ayuda a entender si tiene señales de estafa.",
  },
  {
    title: "Subí una captura o sacá una foto",
    body:
      'Entrá a Naisa, tocá "Subir una captura" (si ya tenés la imagen guardada) o "Sacar una foto" ' +
      "(si el mensaje está en la pantalla de la compu o en otro celular).",
  },
  {
    title: "Naisa analiza",
    body: "Naisa mira la imagen y te dice si ve señales de estafa o no. Tarda unos segundos.",
  },
  {
    title: "Leé el veredicto",
    body:
      "Vas a ver un veredicto en color: verde (no veo señales de estafa), amarillo (hay señales sospechosas), " +
      "rojo (parece una estafa) o gris (no pude analizarla). Cada uno viene con una explicación y una recomendación " +
      "de qué hacer.",
  },
  {
    title: "¿No sabés cómo sacar una captura?",
    body:
      "Si no sabés cómo sacar una captura, en Naisa hay un tutorial. Y si el mensaje está en la compu o en otro " +
      "celular, sacale una foto con la cámara.",
    withTutorial: true,
  },
  {
    title: "Consultalo con alguien de confianza",
    body:
      "Si tenés dudas, mostrale el resultado a alguien de tu familia o a un contacto que sepa de computadoras. " +
      "Naisa es una segunda opinión, no un reemplazo del criterio.",
  },
  {
    title: "Si el veredicto fue rojo o amarillo, no toques nada",
    body:
      "Si el veredicto fue rojo o amarillo, no toques el link ni compartas datos. Verificá por el canal oficial de " +
      "la empresa o institución.",
  },
];

export const SCREENSHOT_TUTORIAL = {
  summary: "Abrir el tutorial: cómo sacar una captura",
  title: "Cómo sacar una captura",
  items: [
    {
      label: "Android",
      text: "Apretá a la vez los botones de encendido y de volumen para abajo. La captura se guarda en la galería.",
    },
    {
      label: "iPhone",
      text: "Apretá a la vez el botón lateral y el de volumen para arriba. La captura se guarda en Fotos.",
    },
    {
      label: "En la compu o en otro celular",
      text: 'Si el mensaje está en la pantalla de la computadora o en otro celular, tocá "Sacar una foto" en Naisa y apuntá la cámara.',
    },
  ],
  note: 'Si tu celular es distinto, buscá "captura de pantalla" en el menú. Después, en Naisa, tocá "Subir una captura" y elegí la imagen.',
};

export const FAQ_TITLE = "Dudas de seguridad";

export type LandingFaq = { question: string; answer: string };

export const FAQS: LandingFaq[] = [
  {
    question: "¿Qué hago si me piden un código por mensaje?",
    answer:
      "Nunca compartas un código que te llegue por mensaje, ni siquiera con alguien que diga ser de tu banco o de " +
      "ANSES. Las empresas legítimas nunca te piden códigos por WhatsApp, SMS o correo.",
  },
  {
    question: "¿Cómo sé si un link es falso?",
    answer:
      "Desconfiá de los links que te llegan por mensaje y no esperabas. Antes de tocar, fijate si el dominio " +
      "coincide con el de la empresa (por ejemplo, anses.gob.ar o dhl.com). Si no estás seguro, escribí la " +
      "dirección vos mismo en el navegador.",
  },
  {
    question: "¿Qué hago si me llegó un mensaje de un banco?",
    answer:
      "No toques el link ni respondas. Abrí la app del banco desde el ícono de tu teléfono (no desde el mensaje) y " +
      "fijate si hay algún aviso. Si no encontrás nada, llamá al número que figura en el dorso de tu tarjeta.",
  },
  {
    question: "¿Naisa me protege de todas las estafas?",
    answer:
      "No. Naisa te da una segunda opinión, pero no es infalible. Si el veredicto es verde, igual verificá por tu " +
      "cuenta si tenés dudas. Si es rojo, no toques nada y consultá por el canal oficial.",
  },
  {
    question: "¿Puedo usar Naisa si no sé sacar una captura de pantalla?",
    answer:
      "Sí. En Naisa hay un tutorial que te explica cómo hacerlo. Y si el mensaje está en la compu o en otro celular, " +
      "podés sacarle una foto con la cámara.",
  },
  {
    question: "¿Naisa guarda mis capturas?",
    answer:
      "No. La captura viaja a un proveedor que la analiza y la elimina en un plazo máximo de 30 días. La copia " +
      "original queda en tu teléfono. No guardamos tus capturas en nuestros servidores.",
  },
];

export const PRIVACY_TITLE = "Privacidad";

export type LandingPrivacyBlock = { title: string; body: string };

export const PRIVACY_BLOCKS: LandingPrivacyBlock[] = [
  {
    title: "No tenés que crear una cuenta.",
    body:
      "Para usar Naisa no necesitás crear una cuenta, ni dar tu nombre, ni tu DNI. En esta versión de prueba, el " +
      "código de acceso se pide por correo. Cuando Naisa se pueda comprar, el pago lo va a procesar un medio de " +
      "pago; Naisa no recibe ni guarda los datos de tu tarjeta.",
  },
  {
    title: "No guardamos tus capturas.",
    body:
      "No hay cuentas, no hay perfiles y no hay historial de lo que consultaste. No asociamos las consultas a tu " +
      "nombre. Naisa no guarda tus capturas en sus servidores.",
  },
  {
    title: "Las capturas se conservan hasta 30 días.",
    body:
      "La imagen viaja a un proveedor que la analiza, no la usa para entrenar modelos y la conserva hasta 30 días " +
      "para monitoreo de abuso; puede conservarla más si la ley lo exige. Después se borra. La copia original queda " +
      "en tu teléfono.",
  },
  {
    title: "Tu criterio es tuyo.",
    body:
      "Naisa no reemplaza tu juicio ni el de tu familia. Es una capa extra de claridad. Si tenés dudas, siempre " +
      "consultá con alguien de confianza o por el canal oficial.",
  },
];

export const PRIVACY_MORE = "Leé la política completa";

export const PRIVACY_CONTACT_BEFORE = "¿Tenés más dudas? Escribinos a ";
export const PRIVACY_CONTACT_AFTER = " y te respondemos.";

export const CTA_TITLE = "Mirá el mensaje con calma.";
export const CTA_TEXT =
  "Si te llegó algo que te hace dudar, subilo y leé qué ve Naisa. No hace falta entender de tecnología.";

export const FOOTER_DISCLAIMER =
  "Naisa es una herramienta independiente. No pertenece a ningún banco, empresa de envíos ni organismo público.";
