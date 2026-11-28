/* ============================================================
   ARCHIVO DE PREGUNTAS  —  es lo ÚNICO que hay que editar.
   ============================================================

   1) CONFIG.temas  -> los 3 temas elegidos de la materia
                       (se usan en las etiquetas y en el resumen final).
   2) QUESTIONS     -> las preguntas, de la más fácil a la más difícil.
                       Pueden ser 3 o 4 opciones (A/B/C o A/B/C/D).
                       El premio se ajusta solo al número de preguntas.

   Campos de cada pregunta:
     tema        número del tema: 0, 1 o 2 (posición en CONFIG.temas)
     pregunta    el enunciado
     opciones    lista de opciones, en orden A, B, C...
     correcta    índice de la correcta (0 = A, 1 = B, 2 = C, 3 = D)
     explicacion (opcional pero recomendado) se muestra tras responder:
                 es lo que hace que sea didáctico y no "un Kahoot más"
     pista       (opcional) lo que dice "tu compañero" en la llamada

   Cuando tengan las preguntas reales: reemplazar QUESTIONS y poner
   borrador: false para quitar el aviso amarillo.
   ============================================================ */

window.CONFIG = {
  titulo: "¿Quién quiere ser UAOmillonario?",
  subtitulo: "De la Universidad a la Organización",
  borrador: true, // <- cambiar a false con las preguntas reales
  temas: [
    { nombre: "Tema 1", emoji: "🎓" }, // TODO: nombre real del tema 1
    { nombre: "Tema 2", emoji: "🧭" }, // TODO: nombre real del tema 2
    { nombre: "Tema 3", emoji: "🚀" }, // TODO: nombre real del tema 3
  ],
};

window.QUESTIONS = [
  // ---- EJEMPLOS: reemplazar por las preguntas reales ----
  {
    tema: 0,
    pregunta: "EJEMPLO: ¿Cuántas opciones puede tener cada pregunta de este juego?",
    opciones: ["Solo 2", "3 o 4", "Más de 10"],
    correcta: 1,
    explicacion: "Cada pregunta admite A/B/C (o A/B/C/D). Aquí irá la explicación del concepto.",
    pista: "Yo recuerdo que eran 3 o 4, no más.",
  },
  {
    tema: 1,
    pregunta: "EJEMPLO: ¿Qué archivo hay que editar para cambiar las preguntas?",
    opciones: ["index.html", "questions.js", "app.js"],
    correcta: 1,
    explicacion: "Todo el contenido vive en questions.js; el resto del juego no se toca.",
  },
  {
    tema: 2,
    pregunta: "EJEMPLO: ¿Dónde se guarda el progreso de cada jugador?",
    opciones: ["En una base de datos", "En el caché (localStorage) de su navegador", "En el servidor de Vercel"],
    correcta: 1,
    explicacion: "No hay base de datos: cada persona guarda su avance en su propio navegador y puede reiniciarlo.",
  },
  {
    tema: 0,
    pregunta: "EJEMPLO: ¿Qué pasa si respondes mal después de pasar un punto seguro?",
    opciones: ["Pierdes todo", "Te quedas con el premio del último punto seguro", "Vuelves a empezar sin nada"],
    correcta: 1,
    explicacion: "Los puntos seguros (⭐) garantizan lo ganado hasta ahí, como en el programa original.",
  },
  {
    tema: 1,
    pregunta: "EJEMPLO: ¿Cuántos comodines tiene el jugador?",
    opciones: ["3: 50:50, compañero y público", "Ninguno", "10"],
    correcta: 0,
    explicacion: "Cada comodín se puede usar una sola vez por partida.",
  },
];
