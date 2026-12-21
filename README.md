# ⚔️ Duelo de Estudio

Juego web de estudio **solo y con amigos en vivo**, que combina lo mejor de Quizlet, Kahoot y Preguntados: reactivos originales de temas comunes EXANI-II / UNAM (Matemáticas, Física, Química, Español y ortografía, Comprensión lectora y literatura, Inglés). Estudiar divertido, con reto sano: **el mejor puntaje gana**.

**Jugar:** https://zejizon1.github.io/duelo-de-estudio/

## Modos de juego
- **🤖 Solo contra la IA (por niveles):** 5 rivales, de ~50% de aciertos y lento a ~90% y rápido. Ganar un nivel desbloquea el siguiente; el avance se guarda en tu teléfono.
- **🎲 Minijuegos estilo Quizlet:** Tarjetas (flashcards con autocalificación), Aprender (adaptativo: lo que fallas regresa hasta dominarlo) y Combinar (pares contra reloj, con tu récord guardado).
- **📚 Sets propios:** crea y edita tus fichas (término ↔ definición) y preguntas (4 opciones) desde el teléfono; se guardan en tu teléfono y se comparten con un código de texto. Tus sets se juegan en los minijuegos, contra la IA y en vivo.
- **👥 Salas en vivo estilo Kahoot (2 a 8 jugadores):** el anfitrión crea la sala y comparte el código (PIN) o el link; todos se registran solo con su nombre, responden la misma pregunta al mismo tiempo y acertar rápido da más puntos. Tabla de posiciones tras cada pregunta, podio al final, categorías con color estilo Preguntados y bonos por racha 🔥. Modos **Duelo** (todos contra todos) y **Cooperativo** (puntaje de equipo contra meta). Si el anfitrión elige un set propio, el set viaja por la conexión a los invitados.

## Arquitectura ($0)
- Sitio estático en **GitHub Pages** (sin servidores de paga, sin Netlify).
- Conexión en vivo navegador-a-navegador con **PeerJS** usando su broker público gratuito (cloud.peerjs.com): el anfitrión es la autoridad del marcador y sincroniza preguntas, respuestas y puntajes. Sin cuentas ni claves.
- **Auto-actualización:** la página consulta `version.json` sin caché al abrir y cada minuto; si hay versión nueva, se actualiza sola entre pantallas (nunca a media ronda).

## Progreso tipo carrera (v2.1)
- **Perfil y rangos en tu teléfono (localStorage, sin cuentas):** todo lo que juegas suma **XP** (fácil 10, media 15, difícil 25; +50 por ganar, +10 por partida). Escalera de rangos: 🌱 Aspirante (0) → 📖 Estudiante (300) → 🔬 Practicante (800) → 🩺 Interno (1,500) → 💉 Residente (2,500) → 👨‍⚕️ Médico general (4,000) → 🎓 Especialista (6,000) → 👑 Leyenda del examen (9,000). Avanzas a tu ritmo, aunque tu amigo no esté jugando.
- **Dificultad progresiva:** cada reactivo trae dificultad `d` (1 fácil, 2 media, 3 difícil); el banco tiene 18 por tema (6 de cada nivel). Cada ronda abre fácil y cierra difícil; los rangos altos arrancan más arriba. En vivo manda el rango del anfitrión.
- **👑 Coronas por categoría (estilo Preguntados):** con 10 aciertos acumulados en un tema ganas su corona; tu perfil muestra las coronas y tu dominio (%) por tema.

## Cómo anexar contenido nuevo
- **Reactivos del banco:** agrega objetos a `BANK` en `questions.js` (tema, pregunta, opciones, índice de correcta, explicación, tip, y `d` = dificultad 1/2/3; `slow`/`fast` opcionales en mate/física).
- **Pares para minijuegos:** agrega objetos `{t, term, def}` a `PAIRS` en `pairs.js`.
- **Niveles de la IA:** agrega objetos a `AI_LEVELS` en `levels.js` (`acc` = % de acierto, `min`/`max` = su tiempo de respuesta).
- Al publicar, sube el número en `version.json` **y** en `APP_VERSION` (en `index.html`) para que la auto-actualización lo detecte.

## Límites conocidos
- La sala vive en el navegador del anfitrión: si él cierra la página o se queda sin internet, la sala se cierra para todos.
- Máximo práctico: 8 jugadores por sala (conexiones directas al anfitrión).
