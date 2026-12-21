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

## v2.2.0 — Todo fusionado, colorido y con mascotas
- **Mapa de navegación (4 pestañas, anti-saturación):**
  - **🏠 Inicio:** franja de perfil (rango, XP, título, barra «te faltan X XP»), mascota guía que te saluda, botón grande **JUGAR** y «Continúa» con UNA recomendación según tu encuesta. Coronas en una fila.
  - **🎮 Jugar:** un solo flujo — Solo (Contra la IA · Clásico ruleta) o Con amigos (crear sala / unirse con código). El modo (Duelo · Cooperativo · Clásico) y el formato (Individual · **Por equipos Rojo vs Azul**) se eligen dentro del lobby, no en pantallas separadas.
  - **📚 Aprender:** Tarjetas · Aprender · Combinar con UN solo selector de fuente, y la biblioteca fusionada: Sets de la plataforma (del banco, etiquetados con su fuente: temarios oficiales CENEVAL EXANI-II y UNAM) · Sets compartidos (importar por código) · Mis sets (con «Crear desde mi apunte»: pegas tu texto y la app detecta «término: definición», «término — definición», «término = definición» y pares P:/R:, generando un set BORRADOR editable; todo en tu navegador, nada se sube).
  - **👤 Perfil:** rango, XP, estadísticas, dominio por tema, coronas, **🏆 Mis premios**, tu encuesta y el botón de sonido.
- **Botones Kahoot:** las 4 opciones siempre con su color y figura (🔺 rojo · 🔷 azul · 🟡 amarillo · 🟩 verde) en todos los modos; retro visual inmediata.
- **Variedad de preguntas mezcladas en las rondas (banco de 139):** quiz de 4 opciones (108), Verdadero/Falso (12), Ordena/puzzle (7) y Respuesta escrita corta (12, con calificación tolerante a mayúsculas/acentos y equivalencia numérica). También viajan en partidas en vivo.
- **🎡 Clásico Preguntados:** ruleta de categorías (solo y en vivo por turnos); 3 aciertos de una categoría en la misma partida = su corona de la partida.
- **🔴🔵 Modo por Equipos:** en el lobby del Duelo, asignación automática equilibrada, puntaje por equipo (suma de miembros), totales por equipo tras cada pregunta, podio por equipos + mejor jugador (MVP). Convive con el Individual.
- **🏆 Premios ranked:** 8 premios cosméticos ligados a rangos, coronas, partidas y puntaje (insignias y títulos en el perfil, y accesorios que la mascota se pone: gorra, estetoscopio, birrete, lentes, corona). Todo guardado en el teléfono, nada monetario.
- **🐾 Mascotas y audio:** 4 frijolitos originales en SVG (la guía con bata y accesorios desbloqueables + 3 compañeros); la guía reacciona a aciertos, errores (sin burla), rachas y podio. Sonidos generados con WebAudio (clic, acierto, error suave, ruleta, ticks de cuenta regresiva, fanfarria, racha, volteo) sincronizados con cada acción; botón 🔊/🔇 persistente; nada suena antes de tu primer toque. Animaciones CSS ligeras y confeti en el podio.
- **🎯 Encuesta inicial (4 preguntas, con botón «Saltar»):** examen, método preferido (tarjetas / preguntas rápidas / competir / mixto), estilo (solo/amigos/mixto) y tema de refuerzo. Inicio recomienda el modo acorde a tu método. Editable desde Perfil.
- **📱 PWA:** instalable («Agregar a pantalla de inicio», pantalla completa), icono propio, pantalla de carga breve. El service worker va red-primero para no romper la auto-actualización.
- **Alcance honesto ($0, sin servidor):** la biblioteca de sets compartidos funciona por código/link (no hay catálogo central en la nube); el progreso vive en cada teléfono (sin cuentas ni sincronización entre dispositivos).

## Cómo anexar contenido nuevo
- **Reactivos del banco:** agrega objetos a `BANK` en `questions.js` (tema, pregunta, opciones, índice de correcta, explicación, tip, y `d` = dificultad 1/2/3; `slow`/`fast` opcionales en mate/física).
- **Pares para minijuegos:** agrega objetos `{t, term, def}` a `PAIRS` en `pairs.js`.
- **Niveles de la IA:** agrega objetos a `AI_LEVELS` en `levels.js` (`acc` = % de acierto, `min`/`max` = su tiempo de respuesta).
- Al publicar, sube el número en `version.json` **y** en `APP_VERSION` (en `index.html`) para que la auto-actualización lo detecte.

## Límites conocidos
- La sala vive en el navegador del anfitrión: si él cierra la página o se queda sin internet, la sala se cierra para todos.
- Máximo práctico: 8 jugadores por sala (conexiones directas al anfitrión).
