# ¿Quién quiere ser UAOmillonario?

Juego tipo "¿Quién quiere ser millonario?" sobre la materia **De la Universidad a la Organización** (UAO).
Sitio estático, sin dependencias ni base de datos: el progreso vive en el `localStorage` de cada jugador y se puede reiniciar.

## Agregar las preguntas
Edita solo **`questions.js`**: los 3 temas (`CONFIG.temas`) y la lista `QUESTIONS`
(de la más fácil a la más difícil, 3 o 4 opciones, con `explicacion`). Pon `borrador: false` al terminar.
Los premios y los puntos seguros se ajustan solos al número de preguntas.

## Probar en local
Abre `index.html` en el navegador, o `npx serve .`

## Deploy en Vercel
1. Importa el repo en vercel.com → *Add New Project*.
2. Framework preset: **Other**. Sin build command ni output directory.
3. Cada `git push` a `main` se publica solo.

## Para la exposición
- 🖥️ **Modo presentación**: letra grande (botón arriba a la derecha).
- Atajos: `A` `B` `C` `D` eligen, `Enter` confirma / avanza.
- Tras cada respuesta se muestra la explicación: ahí está lo didáctico.
