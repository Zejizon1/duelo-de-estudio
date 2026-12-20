# ⚔️ Duelo de Estudio

Juego web de estudio **en vivo para 2 jugadores**: competir (duelo 1 vs 1) o cooperar, con reactivos originales de temas comunes EXANI-II / UNAM (Matemáticas, Física, Química, Español y ortografía, Comprensión lectora y literatura, Inglés).

**Jugar:** https://zejizon1.github.io/duelo-de-estudio/

## Cómo se juega
1. Un jugador crea la sala y comparte el link o el código de 5 letras por WhatsApp.
2. El otro entra con el código y su nombre (sin cuenta).
3. El anfitrión elige tema y modo e inicia la ronda de 8 preguntas.
4. Cada acierto muestra por qué es la correcta, un tip y, en mate/física, técnica lenta y rápida.
5. Al final: marcador, revancha y retos por tema.

## Arquitectura ($0)
- Sitio estático en **GitHub Pages** (sin servidores de paga, sin Netlify).
- Conexión en vivo navegador-a-navegador con **PeerJS** usando su broker público gratuito (cloud.peerjs.com): el anfitrión es la autoridad del marcador y sincroniza preguntas, respuestas y puntajes. Sin cuentas ni claves.
