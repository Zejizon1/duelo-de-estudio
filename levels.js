// Niveles del rival IA — Duelo de Estudio (modo solo)
// acc  = probabilidad de que la IA acierte cada reactivo (0 a 1)
// min/max = rango de milisegundos en que la IA "responde" (más nivel = más rápida)
// Para subir niveles nuevos: agrega un objeto al arreglo; el desbloqueo es
// progresivo (ganar un nivel abre el siguiente) y se guarda en el teléfono.
const AI_LEVELS = [
  { name: "Novato distraído", emoji: "🐢", acc: 0.50, min: 9000,  max: 16000, desc: "Lento y falla la mitad. ¡Para calentar motores!" },
  { name: "Estudiante aplicado", emoji: "📚", acc: 0.60, min: 7000,  max: 13000, desc: "Ya estudió un poco: acierta 6 de cada 10." },
  { name: "Buen rival", emoji: "🎯", acc: 0.70, min: 5500,  max: 11000, desc: "Acierta 7 de cada 10 y responde más rápido." },
  { name: "Casi médico", emoji: "🩺", acc: 0.80, min: 4000,  max: 9000,  desc: "Acierta 8 de cada 10. Aquí ya hay que esforzarse." },
  { name: "Leyenda del examen", emoji: "👑", acc: 0.90, min: 2500,  max: 7000,  desc: "Acierta 9 de cada 10 y vuela. ¡A darlo todo!" }
];
