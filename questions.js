/* ============================================================
   ARCHIVO DE PREGUNTAS  —  es lo ÚNICO que hay que editar.
   ============================================================

   1) CONFIG.temas  -> los temas de la materia (se usan en las etiquetas
                       y en el resumen final por tema).
   2) QUESTIONS     -> las preguntas, de la más fácil a la más difícil.
                       Pueden ser 3 o 4 opciones (A/B/C o A/B/C/D).
                       El premio se ajusta solo al número de preguntas.

   Campos de cada pregunta:
     tema        número del tema (posición en CONFIG.temas: 0, 1, 2, 3)
     pregunta    el enunciado
     opciones    lista de opciones, en orden A, B, C...
     correcta    índice de la correcta (0 = A, 1 = B, 2 = C, 3 = D)
     explicacion se muestra tras responder: por qué es la correcta
     pista       (ya no se muestra: la llamada la hace un compañero en vivo)
   ============================================================ */

window.CONFIG = {
  titulo: "¿Quién quiere ser UAOmillonario?",
  subtitulo: "De la Universidad a la Organización",
  borrador: false,
  temas: [
    { nombre: "Inteligencia emocional", emoji: "💬" },
    { nombre: "Ética y moral", emoji: "⚖️" },
    { nombre: "Propósito personal", emoji: "🧭" },
    { nombre: "Todo integrado", emoji: "🎓" },
  ],
};

window.QUESTIONS = [
  // 1 · Inteligencia emocional (definición)
  {
    tema: 0,
    pregunta: "¿Qué significa tener inteligencia emocional?",
    opciones: [
      "Evitar sentir emociones negativas para mantener siempre la calma.",
      "Mantener siempre una actitud positiva sin importar lo que ocurra a nuestro alrededor.",
      "Reconocer, comprender y gestionar nuestras emociones y las de los demás.",
      "Controlar las emociones de otras personas para evitar conflictos.",
    ],
    correcta: 2,
    explicacion:
      "La inteligencia emocional no consiste en evitar emociones, ser siempre positivo ni controlar a otros: es reconocer lo que sentimos, comprenderlo y gestionarlo, y también entender lo que sienten los demás (empatía).",
    pista: "Me suena a 'gestionar' las emociones, las propias y las de los demás.",
  },
  // 2 · Propósito personal (definición)
  {
    tema: 2,
    pregunta: "¿Qué significa tener un propósito personal?",
    opciones: [
      "Tener claridad sobre aquello que le da sentido y dirección a nuestra vida.",
      "Acumular suficiente dinero para vivir sin preocupaciones económicas durante toda la vida.",
      "Cumplir con todas las expectativas que la familia y la sociedad tienen sobre nosotros.",
      "Alcanzar una profesión exitosa y reconocida.",
    ],
    correcta: 0,
    explicacion:
      "El propósito es la claridad sobre lo que le da sentido y dirección a tu vida. El dinero, el éxito profesional o las expectativas ajenas pueden ser consecuencias o metas, pero no son el sentido en sí.",
    pista: "Piensa en el sentido y la dirección de tu vida, no en la plata.",
  },
  // 3 · Ética y moral (honestidad)  ⭐ punto seguro
  {
    tema: 1,
    pregunta: "¿Cuál de las siguientes acciones representa la honestidad?",
    opciones: [
      "Copiar un trabajo ajeno porque todos en el grupo lo hacen.",
      "Reconocer un error ante los demás aunque pueda tener consecuencias.",
      "Ocultar información importante para evitar problemas.",
      "Atribuirse el mérito del trabajo de otra persona.",
    ],
    correcta: 1,
    explicacion:
      "La honestidad se demuestra sobre todo cuando cuesta algo: reconocer un error aunque traiga consecuencias. Copiar, ocultar información o quedarse con el mérito ajeno son formas de deshonestidad.",
    pista: "Lo honesto es lo que cuesta: aceptar el error.",
  },
  // 4 · Propósito personal (construcción)
  {
    tema: 2,
    pregunta: "¿Cuál de los siguientes elementos ayuda a construir un propósito personal?",
    opciones: [
      "Conocerse a uno mismo.",
      "Identificar los propios valores.",
      "Reconocer intereses, talentos y aspiraciones.",
      "Todas las anteriores.",
    ],
    correcta: 3,
    explicacion:
      "Conocerte, identificar tus valores y reconocer tus intereses, talentos y aspiraciones son piezas del mismo rompecabezas: el propósito se construye uniéndolas, por eso la respuesta es «todas las anteriores».",
    pista: "Si las tres primeras ayudan, ojo con la última opción.",
  },
  // 5 · Ética y moral (legal vs ético)
  {
    tema: 1,
    pregunta: "¿Una acción puede ser legal, pero no necesariamente ética?",
    opciones: [
      "Sí, porque las leyes y los principios éticos no siempre coinciden.",
      "No, porque todo lo que es legal también resulta ético para la sociedad.",
      "No, porque la ética siempre depende de lo que establezcan las leyes del país.",
      "Solo ocurre en el ámbito empresarial, donde las normas son más flexibles.",
    ],
    correcta: 0,
    explicacion:
      "La ley fija mínimos que se pueden exigir; la ética pregunta si algo es correcto. Una empresa puede cumplir la norma al pie de la letra y aun así aprovechar un vacío legal para perjudicar a su comunidad: es legal, pero no es ético.",
    pista: "Yo diría que no siempre coinciden: la ley es solo un mínimo.",
  },
  // 6 · Inteligencia emocional (reaccionar vs responder)
  {
    tema: 0,
    pregunta: "¿Cuál es la diferencia entre reaccionar y responder emocionalmente?",
    opciones: [
      "Reaccionar siempre es mejor porque demuestra autenticidad y espontaneidad.",
      "No existe ninguna diferencia, ambas significan expresar lo que se siente.",
      "Responder significa ocultar las emociones.",
      "Reaccionar es impulsivo; responder implica reflexionar antes de actuar.",
    ],
    correcta: 3,
    explicacion:
      "Reaccionar es automático e impulsivo; responder implica hacer una pausa para entender lo que sientes y elegir cómo actuar. Responder no es ocultar emociones, es gestionarlas, y ser auténtico no exige actuar sin pensar.",
    pista: "Reaccionar es impulsivo; responder es pensar antes de actuar.",
  },
  // 7 · Propósito personal (meta vs propósito)  ⭐ punto seguro
  {
    tema: 2,
    pregunta: "¿Cuál es la diferencia entre una meta y un propósito?",
    opciones: [
      "Son exactamente lo mismo, la diferencia es solo una cuestión de palabras o de estilo.",
      "La meta es un resultado específico; el propósito es una dirección o sentido más amplio.",
      "El propósito siempre es económico, mientras que la meta es personal.",
      "Las metas no necesitan planificación, pero el propósito sí la exige.",
    ],
    correcta: 1,
    explicacion:
      "Una meta es un resultado concreto y medible (graduarme, conseguir un empleo); el propósito es la dirección más amplia que le da sentido a esas metas. Las metas sí requieren planificación y el propósito no tiene por qué ser económico.",
    pista: "La meta es concreta; el propósito es el sentido más grande.",
  },
  // 8 · Inteligencia emocional (asertividad)
  {
    tema: 0,
    pregunta: "Tu jefe te hace una observación injusta frente a tus compañeros. ¿Cuál sería la respuesta más asertiva?",
    opciones: [
      "Expresar tu inconformidad en un espacio adecuado, con respeto y argumentos.",
      "Responderle de la misma manera y frente a todos para defender tu dignidad.",
      "Quedarte callado y aceptar cualquier trato para evitar problemas laborales.",
      "Renunciar de inmediato para demostrar que no toleras el irrespeto.",
    ],
    correcta: 0,
    explicacion:
      "Ser asertivo es expresar tu inconformidad con respeto y argumentos, en el momento y lugar adecuados. Responder igual de mal escala el conflicto, callarte te hace aceptar un trato injusto y renunciar de inmediato es reaccionar, no responder.",
    pista: "Asertivo: con respeto y argumentos, pero sin quedarte callado.",
  },
  // 9 · Ética y moral (dilema de seguridad)
  {
    tema: 1,
    pregunta:
      "Eres ingeniero y descubres que una máquina presenta una falla que podría poner en riesgo la vida de los trabajadores. Tu jefe te pide no reportarla porque detener la producción generaría pérdidas económicas. ¿Qué debería prevalecer?",
    opciones: [
      "La rentabilidad de la empresa y la estabilidad de sus ingresos.",
      "La orden del jefe, porque es quien responde por la producción de la planta.",
      "La seguridad de las personas y la responsabilidad profesional.",
      "La continuidad de la producción para evitar pérdidas económicas.",
    ],
    correcta: 2,
    explicacion:
      "Cuando hay riesgo para la vida de las personas, la seguridad y la responsabilidad profesional están por encima de la rentabilidad, de una orden y de la producción. Las pérdidas económicas se pueden recuperar; una vida, no.",
    pista: "Aquí la vida de las personas pesa más que la producción.",
  },
  // 10 · Pregunta integrada (los tres temas)
  {
    tema: 3,
    pregunta:
      "Estás en tu primer empleo y descubres que tu equipo está realizando una práctica poco ética. Si denuncias, podrías perder una oportunidad laboral importante. ¿Qué decisión refleja una formación integral?",
    opciones: [
      "Callar para proteger tu estabilidad laboral, ya que eres nuevo y no conoces cómo funciona el equipo.",
      "Denunciar de inmediato y públicamente, sin analizar antes lo que realmente está pasando.",
      "Evaluar la situación, gestionar el miedo y actuar según tus valores usando los canales adecuados.",
      "Renunciar sin dar explicaciones, para no quedar involucrado en una práctica incorrecta.",
    ],
    correcta: 2,
    explicacion:
      "Une los tres temas: inteligencia emocional (gestionar el miedo y no actuar por impulso), ética (no ser cómplice de lo incorrecto) y propósito (actuar según tus valores). Callar protege tu estabilidad solo a corto plazo; denunciar impulsivamente o renunciar sin explicar no resuelven el problema.",
    pista: "No es callar ni explotar: evaluar, gestionar el miedo y usar los canales adecuados.",
  },
];
