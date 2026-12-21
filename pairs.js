// Pares término ↔ definición — Duelo de Estudio
// Alimentan los minijuegos estilo Quizlet (Tarjetas, Aprender y Combinar).
// Para anexar contenido: agrega objetos {t, term, def} con el tema exacto en "t".
// Temas válidos: "Matemáticas", "Física", "Química", "Español y ortografía",
// "Comprensión lectora y literatura", "Inglés".
const PAIRS = [
/* ================= MATEMÁTICAS ================= */
{t:"Matemáticas",term:"Despejar",def:"Dejar sola a la incógnita de un lado, deshaciendo operaciones en orden inverso"},
{t:"Matemáticas",term:"Regla de tres",def:"Método para hallar un valor desconocido usando una proporción entre tres datos conocidos"},
{t:"Matemáticas",term:"Teorema de Pitágoras",def:"c² = a² + b²: relaciona la hipotenusa con los catetos de un triángulo rectángulo"},
{t:"Matemáticas",term:"Probabilidad",def:"Casos favorables ÷ casos totales"},
{t:"Matemáticas",term:"Promedio (media)",def:"Suma de todos los datos ÷ cantidad de datos"},
{t:"Matemáticas",term:"Porcentaje",def:"Cantidad de cada 100; el 15% de 300 es 45"},
{t:"Matemáticas",term:"Ecuación lineal",def:"Igualdad con una incógnita de exponente 1, como 2x + 6 = 20"},
{t:"Matemáticas",term:"Pendiente",def:"Qué tan inclinada va una recta: cuánto sube y por cada x que avanza"},
/* ================= FÍSICA ================= */
{t:"Física",term:"Velocidad",def:"v = d ÷ t: distancia recorrida entre el tiempo"},
{t:"Física",term:"Segunda ley de Newton",def:"F = m × a: la fuerza es masa por aceleración"},
{t:"Física",term:"Peso",def:"P = m × g: la masa por la gravedad; se mide en newtons"},
{t:"Física",term:"Energía cinética",def:"Ec = ½ m v²: la energía del movimiento; depende del cuadrado de la velocidad"},
{t:"Física",term:"Presión",def:"P = F ÷ A: fuerza entre el área donde se aplica"},
{t:"Física",term:"Densidad",def:"ρ = m ÷ V: qué tan apretada está la masa en un volumen"},
{t:"Física",term:"Inercia (1ª ley de Newton)",def:"Todo cuerpo mantiene su estado de movimiento si nada lo detiene"},
{t:"Física",term:"Ley de Ohm",def:"V = I × R: voltaje = corriente por resistencia"},
/* ================= QUÍMICA ================= */
{t:"Química",term:"pH",def:"Escala de 0 a 14: menor pH = más ácido; 7 es neutro"},
{t:"Química",term:"Isótopos",def:"Átomos del mismo elemento con distinto número de neutrones (distinta masa)"},
{t:"Química",term:"Molaridad",def:"M = moles de soluto ÷ litros de disolución"},
{t:"Química",term:"Número atómico (Z)",def:"El número de protones de un elemento; define qué elemento es"},
{t:"Química",term:"Número de Avogadro",def:"6.022 × 10²³ partículas por mol"},
{t:"Química",term:"Oxidación",def:"Perder electrones (la reducción es ganarlos)"},
{t:"Química",term:"Enlace iónico",def:"Un átomo cede electrones y otro los gana; quedan unidos por atracción + y −"},
{t:"Química",term:"Mezcla homogénea",def:"Mezcla donde no se distinguen las partes, como la sal disuelta en agua"},
/* ================= ESPAÑOL Y ORTOGRAFÍA ================= */
{t:"Español y ortografía",term:"caza (con z)",def:"Del verbo cazar; «casa» con s es la vivienda"},
{t:"Español y ortografía",term:"Palabras en -aje",def:"Se escriben con J: viaje, mensaje, paisaje"},
{t:"Español y ortografía",term:"Palabras que empiezan con hue-",def:"Se escriben con H: huevo, hueso, huella"},
{t:"Español y ortografía",term:"Esdrújula",def:"El golpe de voz cae en la antepenúltima sílaba; SIEMPRE lleva acento (médico)"},
{t:"Español y ortografía",term:"tuvo (con v)",def:"Del verbo tener; «tubo» con b es el cilindro hueco"},
{t:"Español y ortografía",term:"hay (con h y y)",def:"Del verbo haber: indica que algo existe; «ahí» es lugar y «ay» es dolor"},
{t:"Español y ortografía",term:"Punto y coma (;)",def:"Pausa mayor que la coma y menor que el punto; separa listas complejas o ideas muy unidas"},
{t:"Español y ortografía",term:"por qué / porque",def:"«Por qué» separado y con acento pregunta; «porque» junto responde"},
/* ================= COMPRENSIÓN LECTORA Y LITERATURA ================= */
{t:"Comprensión lectora y literatura",term:"Texto narrativo",def:"Cuenta una historia con personajes, en un orden (inicio, problema, final)"},
{t:"Comprensión lectora y literatura",term:"Texto expositivo",def:"Explica un tema con datos, de forma objetiva, sin contar historias"},
{t:"Comprensión lectora y literatura",term:"Texto argumentativo",def:"Defiende una postura con razones para convencer al lector"},
{t:"Comprensión lectora y literatura",term:"Texto instructivo",def:"Da pasos ordenados para hacer algo (recetas, manuales)"},
{t:"Comprensión lectora y literatura",term:"Fábula",def:"Cuento corto con animales que hablan y una moraleja al final"},
{t:"Comprensión lectora y literatura",term:"Crónica",def:"Relato de hechos reales en el orden en que ocurrieron"},
{t:"Comprensión lectora y literatura",term:"Inferir",def:"Concluir algo que el texto sugiere con pistas, aunque no lo diga directo"},
{t:"Comprensión lectora y literatura",term:"Verso y estrofa",def:"Verso = cada renglón del poema; estrofa = el grupo de versos"},
/* ================= INGLÉS ================= */
{t:"Inglés",term:"nurse",def:"Enfermera / enfermero"},
{t:"Inglés",term:"go → went → gone",def:"Pasado y participio del verbo ir (es irregular)"},
{t:"Inglés",term:"child → children",def:"El plural irregular de «niño»"},
{t:"Inglés",term:"heart",def:"Corazón (heart attack = infarto)"},
{t:"Inglés",term:"high ↔ low",def:"Alto ↔ bajo (high blood pressure = presión alta)"},
{t:"Inglés",term:"Present continuous",def:"is/are + verbo en -ing: algo que está pasando ahora (He is running)"},
{t:"Inglés",term:"bigger than",def:"Más grande que: comparativo para dos cosas (adjetivo + -er + than)"},
{t:"Inglés",term:"yesterday",def:"Ayer: marca que la acción pasó en el pasado"}
];
