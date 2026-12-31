// Una ficha por persona. Cómo añadir a alguien: ver LEEME.md
// vive: true = vive · false = falleció · null = no consta (la web lo trata como vivo)
// estado: "documento" · "familia" · "probable" · "sin-confirmar"
var YO = "yo";

var FUENTES = {
  familia: "Contado por la familia"
};

var PERSONAS = [
  // Yo y mis padres
  { id: "yo", nombre: "Manuel Ángel", ap1: "Reyes", ap2: "Resta", sexo: "h", padre: "padre", madre: "madre", vive: true },
  { id: "padre", nombre: "Manuel Ángel", ap1: "Reyes", ap2: "Sánchez", sexo: "h", padre: "manuel-reyes-sanchez", madre: "angeles-sanchez", vive: null },
  { id: "madre", nombre: "Mercedes", ap1: "Resta", ap2: "Cordero", sexo: "m", padre: "jesus-resta", madre: "mercedes-cordero", vive: null },

  // Abuelos
  { id: "manuel-reyes-sanchez", nombre: "Manuel", ap1: "Reyes", ap2: "Sánchez", sexo: "h", padre: "manuel-reyes", madre: "josefa-sanchez", vive: false,
    nacimiento: { fecha: "1933-01-23", lugar: "cadiz" },
    muerte: { fecha: "2000-01-03", lugar: "sevilla" },
    oficio: "Oficinista en CASA (Construcciones Aeronáuticas S. A.)",
    historia: "Quedó huérfano con unos ocho años. Llegó solo a Sevilla hacia 1940 o 1941 y lo crio [[jose-reyes|su tío José]], hermano de su padre. Tuvo dos hermanas cuyo nombre no conocemos.",
    eseDia: { texto: "En Roma, Mussolini fundó el Instituto de Reconstrucción Industrial.", fuente: "Wikipedia, «23 de enero»." } },
  { id: "angeles-sanchez", nombre: "Ángeles", ap1: "Sánchez", ap2: "Rodríguez", sexo: "m", padre: "pedro-sanchez", madre: "mercedes-rodriguez", vive: true,
    nacimiento: { fecha: "1938-12-24", lugar: "sevilla" },
    oficio: "Ama de casa",
    eseDia: { texto: "En plena guerra civil, era el segundo día de la ofensiva franquista sobre Cataluña.", fuente: "Wikipedia, «Ofensiva de Cataluña»." } },
  { id: "jesus-resta", nombre: "Jesús", ap1: "Resta", ap2: "Molina", sexo: "h", padre: "rufo-resta", madre: "vicenta-molina", vive: false,
    nacimiento: { fecha: "1923", lugar: "peage" },
    muerte: { fecha: "2003-07-30", lugar: "sevilla" },
    oficio: "Topógrafo en Dragados",
    historia: "Nació en Francia, hijo de emigrantes, y volvió a Albacete. No combatió en la guerra, pero hizo la mili. Durante el franquismo estuvo preso por comunista en Albacete, Valencia y Burgos. La familia cree que fueron 20 años, de los que cumpliría unos 8; está sin confirmar." },
  { id: "mercedes-cordero", nombre: "Mercedes", ap1: "Cordero", ap2: "González", sexo: "m", padre: "joaquin-cordero", madre: "esperanza-gonzalez", vive: false,
    nacimiento: { fecha: "1928-08-12", lugar: "sevilla" },
    muerte: { fecha: "2019-12-24", lugar: "sevilla" },
    oficio: "Ama de casa",
    eseDia: { texto: "Terminaron los Juegos Olímpicos de Ámsterdam.", fuente: "Wikipedia, «Juegos Olímpicos de Ámsterdam 1928»." } },

  // Bisabuelos
  { id: "manuel-reyes", nombre: "Manuel", ap1: "Reyes", ap2: null, sexo: "h", vive: false },
  { id: "josefa-sanchez", nombre: "Josefa", ap1: "Sánchez", ap2: "Téllez", sexo: "m", vive: false },
  { id: "pedro-sanchez", nombre: "Pedro", ap1: "Sánchez", ap2: "Márquez", sexo: "h", vive: false },
  { id: "mercedes-rodriguez", nombre: "Mercedes", ap1: "Rodríguez", ap2: "Tellado", sexo: "m", vive: false },
  { id: "rufo-resta", nombre: "Rufo", ap1: "Resta", ap2: null, sexo: "h", vive: false, familiaDe: "villapalacios", historia: "Emigró a Francia, donde nació su hijo Jesús." },
  { id: "vicenta-molina", nombre: "Vicenta", ap1: "Molina", ap2: "Bermúdez", sexo: "m", vive: false, historia: "Emigró a Francia, donde nació su hijo Jesús." },
  { id: "joaquin-cordero", nombre: "Joaquín", ap1: "Cordero", ap2: null, sexo: "h", vive: false },
  { id: "esperanza-gonzalez", nombre: "Esperanza", ap1: "González", ap2: null, sexo: "m", vive: false, familiaDe: "villapalacios" },

  // Tíos y primos
  { id: "pedro-luis-reyes", nombre: "Pedro Luis", ap1: "Reyes", ap2: "Sánchez", sexo: "h", padre: "manuel-reyes-sanchez", madre: "angeles-sanchez", vive: null },
  { id: "mercedes-reyes", nombre: "Mercedes", ap1: "Reyes", ap2: "Sánchez", sexo: "m", padre: "manuel-reyes-sanchez", madre: "angeles-sanchez", vive: true },
  { id: "juan-jose-cabrera", nombre: "Juan José", ap1: "Cabrera", ap2: "Dorado", sexo: "h", parejaDe: "mercedes-reyes", parentesco: "Tío, casado con Mercedes", vive: true },
  { id: "javier-resta", nombre: "Javier", ap1: "Resta", ap2: "Cordero", sexo: "h", padre: "jesus-resta", madre: "mercedes-cordero", vive: null },
  { id: "vicenta-resta", nombre: "Vicenta", ap1: "Resta", ap2: "Cordero", sexo: "m", padre: "jesus-resta", madre: "mercedes-cordero", vive: null },
  { id: "pedro-reyes", nombre: "Pedro", ap1: "Reyes", ap2: "Revelles", sexo: "h", padre: "pedro-luis-reyes", vive: null },
  { id: "irene-cabrera", nombre: "Irene", ap1: "Cabrera", ap2: "Reyes", sexo: "m", padre: "juan-jose-cabrera", madre: "mercedes-reyes", vive: true,
    nacimiento: { fecha: "2011" } },
  { id: "javier-cabrera", nombre: "Javier", ap1: "Cabrera", ap2: "Reyes", sexo: "h", padre: "juan-jose-cabrera", madre: "mercedes-reyes", vive: true,
    nacimiento: { fecha: "2018" } },
  { id: "sara-resta", nombre: "Sara", ap1: "Resta", ap2: "Roca", sexo: "m", padre: "javier-resta", vive: null },
  { id: "marta-resta", nombre: "Marta", ap1: "Resta", ap2: "Roca", sexo: "m", padre: "javier-resta", vive: null },
  { id: "emilio-piqueras", nombre: "Emilio", ap1: "Piqueras", ap2: "Resta", sexo: "h", madre: "vicenta-resta", vive: null },
  { id: "maria-piqueras", nombre: "María", ap1: "Piqueras", ap2: "Resta", sexo: "m", madre: "vicenta-resta", vive: null },

  // Hermano de un bisabuelo: hermanoDe se usa cuando no se conoce a los padres
  { id: "jose-reyes", nombre: "José", ap1: "Reyes", ap2: null, sexo: "h", hermanoDe: "manuel-reyes", parentesco: "Tío bisabuelo", vive: null, historia: "Crio a su sobrino [[manuel-reyes-sanchez|Manuel]] cuando quedó huérfano." },

  // Hermanos de mis abuelos
  { id: "hermana-1", nombre: "Hermana 1", ap1: "Reyes", ap2: "Sánchez", sexo: "m", sinNombre: true, padre: "manuel-reyes", madre: "josefa-sanchez", vive: false, historia: "La familia no recuerda su nombre. De las dos hermanas, una murió de niña y la otra de mayor; no sabemos cuál es cuál." },
  { id: "hermana-2", nombre: "Hermana 2", ap1: "Reyes", ap2: "Sánchez", sexo: "m", sinNombre: true, padre: "manuel-reyes", madre: "josefa-sanchez", vive: false, historia: "La familia no recuerda su nombre. De las dos hermanas, una murió de niña y la otra de mayor; no sabemos cuál es cuál." },
  { id: "mercedes-sanchez", nombre: "Mercedes", ap1: "Sánchez", ap2: "Rodríguez", sexo: "m", padre: "pedro-sanchez", madre: "mercedes-rodriguez", vive: false,
    nacimiento: { fecha: "1923-08-14" }, vivio: ["sevilla"] },
  { id: "pedro-sanchez-rodriguez", nombre: "Pedro", ap1: "Sánchez", ap2: "Rodríguez", sexo: "h", padre: "pedro-sanchez", madre: "mercedes-rodriguez", vive: false },
  { id: "rufo-resta-molina", nombre: "Rufo", ap1: "Resta", ap2: "Molina", sexo: "h", padre: "rufo-resta", madre: "vicenta-molina", vive: false },
  { id: "jose-julian-resta", nombre: "José Julián", ap1: "Resta", ap2: "Molina", sexo: "h", padre: "rufo-resta", madre: "vicenta-molina", vive: false },
  { id: "fe-resta", nombre: "Fe", ap1: "Resta", ap2: "Molina", sexo: "m", padre: "rufo-resta", madre: "vicenta-molina", vive: false },
  { id: "jose-cordero", nombre: "José", ap1: "Cordero", ap2: "González", sexo: "h", padre: "joaquin-cordero", madre: "esperanza-gonzalez", vive: false }
];

// Bodas: { pareja: ["id1", "id2"], fecha: "1957-05-12", lugar: "sevilla" }
var BODAS = [
  { pareja: ["manuel-reyes-sanchez", "angeles-sanchez"], fecha: "1964-12-31", lugar: "sevilla" },
  { pareja: ["jesus-resta", "mercedes-cordero"], fecha: "1957", aprox: true, lugar: "sevilla", nota: "Fue en 1957 o 1958" }
];
